# Measure a ride

Compare two builds on the same browser and device. Keep the route, match, weather, display size, pixel ratio and input consistent. Record whether the renderer is a physical GPU or a software driver. An emulated phone viewport tests the controls and layout. Check heat, frame pacing and memory pressure again on a real phone.

### Quick check on the bike

Add `?fps` to the address, or `&fps` if it already has a query. Tap the meter to open its full history and copy the readings. Leave the map closed while measuring. Pedal from rest with W, the up arrow or the touch pad. The ride section tracks up to 120 drawn intervals. It reports the 95th percentile, pictures per second, game time per real second, the delay until movement and the time to net displacement of one metre. Tab switches and menus break the interval sequence. Page time includes simulation, graphics submission and any waits inside those calls. Card memory estimates the allocations made by the game. The meter observes game state on animation frames. A display can present the image later.

The expanded view shows the game’s handover time from navigation. A frame can still be waiting for the display when the controls become available. The meter estimates page and graphics allocations in decimal MB. For a whole-browser comparison use the process measurements below.

### Repeatable comparisons

Use Node with Playwright and Chromium. Run `bash source/check.sh` from the repository root first. Supply a published URL or game folder in place of `.` to test a different build. `PW` can point to a project file from which Node can resolve Playwright and `BROWSER` can select a Chromium executable.

```sh
COST=1 FRAMES=120 node source/tests/benchmark.mjs . > desktop.jsonl
COST=1 RIDE_SECONDS=98 node source/tests/benchmark.mjs . > sustained.jsonl
COST=1 SIM_SECONDS=2.4 node source/tests/benchmark.mjs . phone > touch.jsonl
```

Each invocation opens a fresh browser profile, rides once, then opens a second page with its caches intact and repeats. Set `VISITS=1` for only the cold profile. Alternate which build goes first. Keep each comparison on the same driver and use the same stop condition. Save complete results, including failed visits. A single pair can change with background work, thermal throttling, browser caches or when garbage collection happens.

- A fixed number of moving intervals measures the cost of displaying updates. Read median, p95 and longest frame alongside average fps. A short run can miss a later stall.
- Elapsed time starts at first observed motion. `RIDE_SECONDS` measures sustained use, particularly whether memory drops once the town settles. Record the actual elapsed span. The last update can cross the requested boundary.
- `SIM_SECONDS` measures a fixed period on the game clock. Check `simSeconds`, `overshoot` and `metres`. Compare to elapsed time as well. The simulation can take several physics steps in a displayed interval on a slow device.

### Interpret the counters

`inputToMotion` starts at the trusted event timestamp. `firstMotion` starts at navigation. `firstMetre` is also a timestamp from navigation. Subtract `inputRequested` to compare the time to travel one metre from the first pedal input.

`cost.launch` covers the blank browser through control. `cost.inputThroughRide` covers input through the end of the ride. CPU seconds sum time across reported Chromium processes and include the GPU process. Energy consumption and hardware GPU time require separate instruments. A process that starts and stops between samples can be missed. JavaScript step and submit times include waits.

On Linux with readable `/proc` files, browser memory uses proportional set size (PSS). It includes the browser, renderer and graphics processes. Shared pages are apportioned between processes. Samples missing any process are reported as null and do not enter the summary. Peaks are sampled and can miss short-lived allocations. Compare equal windows of `cost.samples` relative to input and record sample counts. No forced garbage collection runs during measurement.

The isolated checks `browser_cost_test.mjs`, `ride_readings.mjs` and `road_time.mjs` cover the counting rules and clock behaviour. `team_layers.mjs`, `face_layers.mjs` and `face_crop.mjs` verify the texture paths. `asset_bytes.mjs` compares the native decoder with its fallback on real assets. These checks complement a full ride with graphics and audio enabled.


### Check the handover at Olympic Steps

On a cold match-day visit, check the round map at the first handlebar view. Open the map with M and jump to Olympic Steps. Press P as the transition starts, walk a few metres, then press P again. The view should clear onto the steps. Open the map again and choose Watch the final. Time the walk from the tunnel to the lower tier without pressing a key. Wait for the scoreboard, then switch views, leave the stadium and fly the drone. Check that the camera responds throughout, the pitch is visible from the seats, and the console has no team-loading or graphics errors. Keep this sequence separate from the timed ride.

Run these focused checks with Node from the repository root.

```sh
node source/tests/map_arrival.mjs
node source/tests/map_lifetime.mjs
node source/tests/covered_frame.mjs
node source/tests/passage.mjs
node source/tests/team_build.mjs
node source/tests/tunnel_walk.mjs
```

The team-loading test runs the real build transform. Tests on the uncompiled module alone can miss a second request made while the first build is paused.
