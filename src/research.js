const teamMembers = [
  {
    name: 'Aohang Xu',
    role: 'Team Lead & AI Reporting',
    description: 'Coordinates the team, leads project planning, and develops the AI reporting feature.',
    photo: '徐奥航.jpg',
  },
  {
    name: 'Shenghan Guo',
    role: 'Market Validation & Pitching',
    description: 'Led market validation, developed the Lean Canvas, and planned the pitch.',
    photo: '田瞳郭圣菡.jpg',
  },
  {
    name: 'Yuhang Yao',
    role: 'Interactive Web Platform',
    description: 'Built the interactive platform to make spray data easier for drone operators to use.',
    photo: '田瞳姚宇航.jpg',
  },
  {
    name: 'Xiyan Wang',
    role: 'Hardware Integration',
    description: 'Led hardware integration, assembled sensors, and debugged the pneumatic prototype.',
    photo: '田瞳王希言.jpg',
  },
  {
    name: 'Zichen Feng',
    role: 'Simulation Software',
    description: 'Developed the simulation software for droplet motion and grid-based deposition analysis.',
    photo: '田瞳冯子晨.jpg',
  },
];

export const RESEARCH = {
 research: `<p class="eyebrow">RESEARCH / SPRAY PHYSICS</p><h2>From release<br><strong>to deposition.</strong></h2><p class="research-lead">A droplet’s landing point emerges from its size, the surrounding airflow and the time it spends aloft. Tracking these processes links each release point to a landing pattern.</p>
 <div class="research-mechanisms">
  <article class="mechanism-card"><img src="./research/droplet-motion.png" width="1200" height="620" alt="Three droplet sizes follow different paths under gravity and eastward airflow; finer drops travel farther before reaching the surface."><div><span>01 / PARTICLE TRANSPORT</span><h3>Airflow sets the path.</h3><p>Gravity accelerates a droplet downward. Aerodynamic drag pulls it toward the local air velocity. Smaller droplets respond faster to wind and usually remain aloft longer, so their landing points shift farther downwind.</p></div></article>
  <article class="mechanism-card"><img src="./research/evaporation.png" width="1200" height="620" alt="A water droplet shrinks while nonvolatile residue remains, alongside the D squared evaporation relation and temperature and humidity controls."><div><span>02 / EVAPORATION</span><h3>Moisture changes the drop.</h3><p>As water evaporates, diameter and liquid mass decrease. The D² law describes this shrinkage under steady conditions. Warmer, drier air generally speeds water loss; remaining nonvolatile material continues with the droplet toward the landing surface.</p></div></article>
  <article class="mechanism-card"><img src="./research/rotor-downwash.png" width="1200" height="620" alt="Rotor downwash and west-to-east crosswind combine to bend falling droplet paths toward the surface and downwind."><div><span>03 / ROTOR FLOW</span><h3>Downwash reshapes descent.</h3><p>The rotor wake adds downward airflow below the aircraft and outward shear around it. A drop carried through that wake can descend sooner, while crosswind and wake edges shift its path sideways. The landing pattern follows the combined air field.</p></div></article>
  <article class="mechanism-card"><img src="./research/wind-aware-route.png" width="1200" height="620" alt="A field boundary contains a predicted landing band downwind of an upwind release line, with a spray-off turn segment."><div><span>04 / ROUTE PHYSICS</span><h3>Plan for the landing band.</h3><p>Wind speed and direction, release height and droplet size determine where each pass deposits spray. Flight lines can be positioned and oriented so the predicted landing band stays over the target; turns and transfers remain spray-off.</p></div></article>
 </div>
 <div class="research-equations"><div><span>PARTICLE MOMENTUM</span><div class="equation-large">m dv/dt = mg + F<sub>drag</sub></div><div class="drag-law">F<sub>drag</sub> = ½ ρ<sub>a</sub> C<sub>D</sub> A |u − v| (u − v)</div><p>Drag follows the difference between droplet velocity v and local air velocity u, which combines ambient wind with rotor flow.</p></div><div><span>EVAPORATION</span><div class="equation-large">d²(t) = d₀² − Kt</div><p>The evaporation rate K changes with temperature, relative humidity and airflow.</p></div></div>
 <h3 class="experiment-heading">Compare the path with the landing marks.</h3><p>Water-sensitive paper records where droplets arrive and how widely they spread. Comparing paper marks with predicted landing positions checks both the downwind shift and the footprint width. Summed landing mass then forms the deposition map.</p>
 <div class="research-experiment"><figure><img src="./research/bench-measurement.webp" width="1280" height="960" alt="Bench setup with a fan creating crosswind, spray equipment and a laptop displaying captured landing marks."><figcaption>Bench airflow setup and paper-trace imaging station.</figcaption></figure><figure><picture><source media="(max-width: 760px)" srcset="./research/measured-landing-distance-mobile.png"><img src="./research/measured-landing-distance.png" width="1500" height="690" alt="Five measured KZ80-06 nozzle bench conditions: in still air, radial reach is 0.60 m at 1.5 m height and 1.00 m at 1.8 m height. In crosswind, recorded footprint long-axis distances are 2.25 m at 1.5 m and 3.7 m/s, 4.20 m at 1.8 m and 2.8 m/s, and 6.00 m at 2.2 m and 2.8 m/s. Three additional height-by-wind matrix points at 2.0 m and 2.2 m are planned for n>=3 repeatability testing."></picture><figcaption>Five measured KZ80-06 bench conditions (2 still-air radii, 3 crosswind long axes); 3 additional matrix points are scheduled for n ≥ 3 repeatability tests.</figcaption></figure></div>
 <p class="research-summary">Each release point becomes a trajectory; each trajectory becomes a landing location; the mass that reaches the field becomes a spatial deposition pattern.</p>
 <div class="research-references"><span>RELATED STUDIES</span><a href="https://doi.org/10.1590/1809-4430-Eng.Agric.v43n6e20230041/2023" target="_blank" rel="noopener">Rotor airflow and droplet transport · 2023 ↗</a><a href="https://doi.org/10.1063/5.0051078" target="_blank" rel="noopener">Evaporation of dilute droplets · 2021 ↗</a><a href="https://www.mdpi.com/1424-8220/20/19/5473" target="_blank" rel="noopener">Wind-aware spray-route adjustment · 2020 ↗</a><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8958784/" target="_blank" rel="noopener">Coverage path planning for spraying drones · 2022 ↗</a></div>`,
 team: `<header class="team-intro">
   <h2>The team behind <strong>OptiSpray</strong></h2>
   <p class="research-lead">Wind can carry spray beyond the target area, wasting product and exposing nearby areas. We combine spray physics, hardware, software, and customer research to help drone operators plan where spray lands.</p>
 </header>
 <div class="team-list">
   ${teamMembers.map(({ name, role, description, photo }) => `
     <article>
       <div class="team-portrait">
         <img src="./photo/${encodeURIComponent(photo)}" alt="" width="960" height="1280" decoding="async">
       </div>
       <h3>${name}</h3>
       <p class="team-role">${role}</p>
       <p class="team-description">${description}</p>
     </article>
   `).join('')}
 </div>`,
 partner: `<p class="eyebrow">PARTNERSHIPS / FIELD COLLABORATION</p><div class="partner-hero"><div><h2>Bring the field<br><strong>into focus.</strong></h2><p class="research-lead">Connect spray teams, growers and technical partners through weather-aware routes, field coverage and clear spray records.</p><div class="partner-actions"><a class="inline-link" href="./field-route.html">Explore the route case ↗</a><button class="inline-link" type="button" data-scroll-partner>Build a partnership brief ↓</button></div></div><figure class="partner-visual"><img src="./skagit/spray-closeup.png" width="760" height="515" alt="Spray aircraft crossing crop rows as droplets settle above the field."><figcaption>Field conditions, spray paths and landing patterns.</figcaption></figure></div>
 <section class="partner-section"><h3>Areas of collaboration</h3><div class="partner-areas"><article><span>FIELD OPERATIONS</span><p>Weather-aware routes and clear spray records.</p></article><article><span>GROWERS & CO-OPS</span><p>Field boundaries, coverage goals and sensitive edges.</p></article><article><span>RESEARCH & INTEGRATION</span><p>Airflow, droplet behaviour and equipment data.</p></article></div></section>
 <section class="partner-pricing"><h3>Pricing</h3><div class="partner-price-list"><article><span>HARDWARE</span><b>RMB 1,980</b><p>Per device</p></article><article><span>SOFTWARE</span><b>RMB 299</b><p>Per device / year</p></article></div></section>
 <section class="partner-contact"><h3>Partnership brief</h3><p>Create a short brief for your organization.</p><form id="partner-form"><label>Organization<input name="organization" required maxlength="120" placeholder="Organization name"></label><label>Collaboration focus<select name="interest"><option>Field operations</option><option>Growers and co-ops</option><option>Research and integration</option></select></label><label>Notes<textarea name="notes" maxlength="1200" placeholder="Field, equipment or research interests"></textarea></label><button class="button primary" type="submit">DOWNLOAD PARTNERSHIP BRIEF ↓</button></form></section>`,
};
export function initResearch() {
 const dialog=document.getElementById('research-dialog'),content=document.getElementById('research-content');let lastFocus;
 function select(tab){content.innerHTML=RESEARCH[tab]||RESEARCH.research;dialog.querySelectorAll('[data-research-tab]').forEach(b=>{const on=b.dataset.researchTab===tab;b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));});content.scrollTop=0;
  content.querySelector('[data-scroll-partner]')?.addEventListener('click',()=>content.querySelector('#partner-form')?.scrollIntoView({behavior:'smooth',block:'center'}));
  content.querySelector('#partner-form')?.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),txt=`OptiSpray / Partnership brief\n\nOrganization: ${d.get('organization')}\nFocus: ${d.get('interest')}\nNotes: ${d.get('notes')}`;const url=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='OptiSpray-partnership-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 }
 document.querySelectorAll('[data-research]').forEach(b=>b.addEventListener('click',()=>{lastFocus=b;select(b.dataset.research);dialog.showModal();document.body.classList.add('dialog-open');dialog.querySelector('.dialog-close').focus({preventScroll:true});requestAnimationFrame(()=>{content.scrollTop=0;});}));
 dialog.querySelectorAll('[data-research-tab]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.researchTab)));
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');lastFocus?.focus();});
}
