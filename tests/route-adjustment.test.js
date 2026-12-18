import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

function loadRouteAdjustment(lang = 'en') {
  const htmlPath = path.resolve('public/dashboard/aeroguard-dashboard-standalone.html');
  const html = fs.readFileSync(htmlPath, 'utf8');
  const match = html.match(/<script id="aeroguard-route-adjustment-source">([\s\S]*?)<\/script>/);
  assert.ok(match, 'aeroguard-route-adjustment-source script block must exist');

  const context = {
    globalThis: {},
    document: { documentElement: { lang } },
    MutationObserver: class { observe() {} disconnect() {} },
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    Boolean,
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(match[1], context);
  return context.AeroGuardRouteAdjustment;
}

test('W01 route adjustment reproduces 1.23% -> 1.90% -> 1.60% and +123 m² gap on reference dataset', () => {
  const refPath = path.resolve('tests/fixtures/W01-reference.json');
  assert.ok(fs.existsSync(refPath), 'W01-reference.json fixture must exist');
  const rawRef = JSON.parse(fs.readFileSync(refPath, 'utf8'));
  const api = loadRouteAdjustment('en');

  const prepared = api.prepare(rawRef);
  assert.equal(prepared.particles.length, rawRef.landings.length);

  // Advance 5 spray passes -> t = endTime of 5th spray segment (segment index 8, source_segment_number 9)
  const sprayPasses = prepared.segments.filter((s) => s.spray);
  const fifthPassEnd = api.endTime(sprayPasses[4]);
  assert.ok(Math.abs(fifthPassEnd - 216.574) < 0.01);

  const prevWind = { wind_from_deg: 270, wind_speed_mps: 4.6 };
  const nextWind = { wind_from_deg: 0, wind_speed_mps: 5.0 };

  const result = api.compare(prepared, prepared.segments, fifthPassEnd, prevWind, nextWind, false);
  assert.equal(result.decision, 'pending');
  assert.equal(result.before.toFixed(2), '1.23');
  assert.equal(result.original.toFixed(2), '1.90');
  assert.ok(result.proposal);
  assert.equal(result.proposal.shift, 1);
  assert.equal(result.proposal.number, 37);
  assert.equal(result.proposal.connector, 36);
  assert.equal(result.proposal.forecast.toFixed(2), '1.60');
  assert.equal(result.proposal.newGap, 123);
  assert.equal(result.proposal.repeatChange, 123);

  // Once accepted, subsequent comparison locks and keeps the adopted route
  const afterAccept = api.compare(prepared, result.proposal.segments, fifthPassEnd, nextWind, nextWind, true);
  assert.equal(afterAccept.decision, 'keep');
  assert.equal(afterAccept.proposal, null);

  // Once incoming transfer 36 has already started, no late route modification is proposed
  const transfer36 = prepared.segments.at(-2);
  const lateResult = api.compare(prepared, prepared.segments, transfer36.start_time_s + 1.0, prevWind, nextWind, false);
  assert.equal(lateResult.decision, 'keep');
  assert.equal(lateResult.proposal, null);
});

test('W01 reportHtml renders coherent KPI cards, decision status, and segment spray states', () => {
  const refPath = path.resolve('tests/fixtures/W01-reference.json');
  const rawRef = JSON.parse(fs.readFileSync(refPath, 'utf8'));
  const api = loadRouteAdjustment('en');
  const prepared = api.prepare(rawRef);
  const sprayPasses = prepared.segments.filter((s) => s.spray);
  const t = api.endTime(sprayPasses[4]);

  const event = api.compare(
    prepared,
    prepared.segments,
    t,
    { wind_from_deg: 270, wind_speed_mps: 4.6 },
    { wind_from_deg: 0, wind_speed_mps: 5.0 },
    false,
  );
  event.decision = 'accepted';
  event.plan = 'B';

  const adopted = event.proposal.segments;
  const boundaries = [
    api.flight(adopted, adopted.at(-2).start_time_s),
    api.flight(adopted, adopted.at(-1).start_time_s),
    api.flight(adopted, api.endTime(adopted.at(-1))),
  ];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const html = api.reportHtml({ routeAdjustment: { events: [event], boundaries } }, esc);

  assert.match(html, /1\.90%/);
  assert.match(html, /1\.60%/);
  assert.match(html, /\+123 m²/);
  assert.match(html, /Adopted/);
  assert.match(html, /13:04\.14 · Segment 36 · Spray off/);
  assert.match(html, /13:07\.76 · Segment 37 · Spray on/);
});
