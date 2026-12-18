# OptiSpray — Precision in Every Drop

An English-first, six-chapter product and research experience for AeroGuard / Team 田瞳. Built on the supplied Three.js aircraft, agricultural environment, modular assembly and scroll-driven camera system.

## Run and build

Use Node.js 22.12+ (Node 24 recommended; `.nvmrc`). The Mac's default Node 16 cannot run Vite 7.

```sh
nvm use
npm ci
npm run dev -- --host 127.0.0.1
npm test
npm run build
npm run preview
```

Open `http://127.0.0.1:5173/product-experience.html` to explore the AI Decision Assistant, weather-aware planning, drift prediction, operation replay and reports in the farmland case. The experience reuses the site aircraft, the aerial map and Poly Haven’s CC0 *Farm Field* environment. Run `npm run build` to build the site for HTTP hosting.

The HDRI is *Farm Field*, photographed by Dimitrios Savva and processed by Jarod Guest, from [Poly Haven](https://polyhaven.com/a/farm_field). It is released under [CC0](https://polyhaven.com/license).

## Offline review

On Windows, run `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\package-offline.ps1` from the project root. This builds `dist/` and creates `output/product-experience-offline.zip`. Extract the ZIP and double-click `Open-Product-Experience.cmd`; it opens the preview and starts the included local server in the background only when needed. The server remains available for the current Windows session. It needs no internet, Node.js, npm, or remote backend. To run it visibly in a PowerShell window, use `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Start-Offline-Review.ps1 -OpenBrowser`. Do not open the HTML directly with `file://`.

Edit the source project and run the package command again to refresh the offline copy. The extracted folder also includes `OFFLINE-REVIEW-README.txt` with the run steps and data limitations.

Deploy the contents of `dist/` to static hosting. Relative Vite paths support subdirectories. Open through HTTP, not `file://`. No backend, tracking, remote fonts or account is required. The partnership form only downloads a local text brief; it does not send anything. A public contact address was not provided.

## Preserved and enhanced

- HOME, PHYSICS ENGINE, WIND INTELLIGENCE, PRECISION MAPPING, ENGINEERING, SIMULATION LAB remain in one continuous Three.js scene.
- The original aircraft, crop instancing, field, atmospheric effects and exploded component selection are retained. The cup-anemometer illustration was replaced by a conceptual ultrasonic assembly to match the Brief's sensing approach.
- Wind, travel direction, release height, reference diameter and flow share one state. Model trajectories drive particles, charts and mass deposition. Three illustrative routes share geometry with the replay and deposition sampler.
- Upwind comparison translates a route by calculated mean drift and recomputes retention and CV. It is not an optimizer and does not promise improvement.
- Evidence, Model, Team and Partnerships views provide research detail without covering the primary six chapters with dense text. The source Brief is included at `public/innovation-brief.pdf`.
- Keyboard-operable controls, mobile navigation and scrollable panels, reduced motion, a modal focus trap, and an interactive non-WebGL fallback are included. Background rendering pauses when the tab is hidden or the research panel is open.

## Scientific provenance and limitations

OptiSpray uses **three clearly separated simulation tiers**, each documented in the interface so illustrative previews are never confused with full particle integrations or field trials:

1. **Full-route deposition & replay engine (`public/skagit/`, exported via `scripts/export-skagit.py`)**: Used by the Physics Engine, Precision Mapping, `field-route.html` and the AeroGuard pre-operation comparison (`Plan A` vs. `Plan B`). It replays the 16,000-droplet log-normal Lagrangian simulation with Schiller–Naumann drag, $D^2$ evaporation and single-rotor downwash over NAIP aerial imagery (`8.25 ha`). Weather inputs are synthetic and await field validation.
2. **In-flight route-adjustment estimation (`W01`, `public/dashboard/aeroguard-dashboard-standalone.html`)**: Used in the During-operation AeroGuard workspace (`Plan B`). When the operator enters a simulated wind update before the incoming transfer begins, reference landing samples are shifted by the wind-vector delta multiplied by mean flight time to compare remaining off-field share (`1.90% → 1.60%` for a `1 m` northward shift of pass 37) alongside the geometric coverage gap (`123 m²` on a `1 m` grid). The pilot confirms or rejects the change, and the operation report records the exact decision and segment spray states.
3. **Interactive browser teaching models (`src/physics.js` and `src/lab-physics.js`)**:
   - `src/physics.js` integrates single-droplet buoyancy-adjusted gravity and [OpenFOAM Schiller–Naumann spherical drag](https://cpp.openfoam.org/v13/SchillerNaumannDragForce_8C_source.html) (`0.005 s` midpoint step) for the 2D droplet-trajectory chapter.
   - `src/lab-physics.js` and `src/lab-recommendation.js` run a 1,024-droplet log-normal teaching model (`D50` slider, fixed `16 °C` / `82% RH`, single Gaussian rotor wake, centerline release) on a `36 × 28 m` synthetic grid (`1 m` cells). Its upwind shift preview (`src/ui.js`) is explicitly unconstrained by field boundaries and labelled as a non-executable teaching trade-off. Note that the Simulation Lab slider defines wind direction as **air travel toward** (`90°` = eastward), whereas the AeroGuard dashboard uses meteorological **wind from** (`270°` = west wind).

The Innovation Brief's stationary KZ80-06 nozzle water-sensitive-paper observations, pre-flight multi-parameter comparisons and numerical checks are presented as **reported research results**, separate from browser teaching outputs. Design targets, proposed pricing (`RMB 1,980` hardware + `RMB 299 / year` software) and the free seasonal trial plan for 3–5 teams are labelled accordingly. Integrated airborne guidance and rotor-wake wind calibration remain next-stage milestones.

## Files

- `src/main.js`: resilient app initialization and non-WebGL navigation.
- `src/ui.js`: shared state, model comparison, synchronized controls and run export.
- `src/physics.js`, `src/mission.js`: deterministic teaching calculation and shared route geometry.
- `src/science-view.js`: calculated 3D trajectories, mass texture and accessible chart summaries.
- `src/scene.js`, `src/drone.js`, `src/environment.js`, `src/effects.js`: retained and enhanced 3D assets, camera sequence and rendering.
- `product-experience.html`, `src/product-experience.js`, `src/product-experience.css`: product introduction, eight hardware demonstrations, droplet flight and the three-minute and 90-second product tours.
- `src/product-intelligence.js`, `src/product-dashboard.js`: interactive route and drift views, guided operation, shared map and 3D replay, and access to the AeroGuard workspace.
- `src/platform-demonstration.js`, `public/product-demo/`: workflow overview and focused before-, during- and after-operation views using AeroGuard and Field Route screenshots.
- `src/research.js`: source-derived evidence, equations, team and partnership content.
- `tests/physics.test.js`: physical invariants, direction symmetry, convergence, dose scaling, conservation and route geometry.

## Source map

| Content | Innovation Brief |
| --- | --- |
| Five team members and responsibilities | Q2 / p. 2 |
| ESP32 / RS485, 3-second bench fail-safe, proposed module | Q4 / p. 4 |
| Research route comparisons and mass-vs-count distinction | Q4 / pp. 4–5 |
| Five nozzle conditions, errors, numerical checks and next trials | Q5 / p. 6 |
| 5–20 drone customer fleets and target use cases | Q6 / p. 7 |
| 3–5 teams, free seasonal trial, voluntary conversion | Q8 / p. 9 |
| Planned RMB 1,980 hardware + RMB 299 yearly software; cost limits | Q9 / p. 10 |
| RMB 350,000 / 18-month validation programme | Q10 / p. 11 |

No verified aircraft compatibility, manufacturer partnerships, field efficacy, awards or live telemetry are claimed.

## Verification completed

- Seven Node test cases passed for mass conservation across routes and extreme controls, zero-wind drift, size/height response, cardinal symmetry, integration-step convergence, dose scaling, deterministic output and explicit route shifts.
- 24 Chromium browser checks passed at 1440 × 900 and 390 × 844, including six-chapter navigation, shared controls, comparison/reset, JSON export, research tabs, five team entries, partnership download, modal dismissal, mobile horizontal overflow and a forced non-WebGL fallback.
- Production build smoke-tested over HTTP: scene initialized, engineering selection worked, source PDF returned HTTP 200, no page script errors.
- These are software checks, not validation of real spraying. Safari, Firefox and physical mobile GPU performance have not been tested.

## GitHub Pages

- Repository: https://github.com/JJZHANG0/CONRAD_OPTISPRAY_WEBSITE
- Website: https://jjzhang0.github.io/CONRAD_OPTISPRAY_WEBSITE/
- Publishing source: **GitHub Actions**.

Every push to `main` runs `.github/workflows/deploy-pages.yml`: install the lockfile with Node 24, run the physics tests, build with Vite, and deploy `dist/` to Pages. The workflow can also be started manually from Actions. Build output, dependencies and local ZIP exports are excluded from source control. The source Brief is included in the published website.
