# Autopilot — Flow
Reference inspected: https://prichard.hu/en, 25 November 2026. Dark full-screen stage, particle sculpture transforming through scroll, spacious typography, a light showcase interlude. Inspired by its spatial rhythm; no reused assets, copy, awards, or branding.

Tokens: ink #080e13, chalk #edf2ee, muted #9aadb6, signal #a9e8d2, line #29383e. Manrope display; DM Sans body; IBM Plex Mono for captions. No purple gradients, starfield, or fake credentials.

Composition A (chosen): large left headline + metallic wheel right; scroll dissolves wheel into a ribbon, then a light service demonstration. Quiet dark pricing and editorial sections alternate with light areas.
Composition B: centered headline + wireframe wheel underneath. Rejected: less legible opening, weak hierarchy.

Signature: real wheel geometry dissolves into sampled 3D points which become a flowing customer journey. Anime.js controls a native-scroll timeline. Solid geometry, point cloud, camera composition and copy are coordinated. Finite intro only; no permanent render loop.

Risks addressed: no blocking loader or forced interaction; direct content links; all services rendered as HTML; reduced-motion/static fallback; mobile typography below wheel; examples explicitly illustrative. Preserve all source offers, pricing, FAQ and original variations.

## Second motion pass
Extend the reference's continuous object choreography into the actual service story. Desktop: the three demonstration panels spread from a compact stack into website / WhatsApp / calendar; the connection line draws, messages arrive, then the booking appears. Native scroll controls the sequence; an explicit replay button runs one finite demonstration. Mobile retains normal vertical flow with short local sequences. Headings reveal in masked lines; links roll their labels; accordions open smoothly. Wheel gets restrained pointer parallax and turbulent particle dispersal during the existing morph. Reduced motion presents complete static content, with no pinned demonstration or hidden labels. No permanent ambient loops, cursor replacement, or scroll interception.

## Third pass — a continuous steering motif
The service section becomes a readable four-step vertical story with a sticky SVG dial on desktop. Its arc follows reading progress, its steering wheel turns, and its caption and four jump links identify the current step. Mobile uses a static-position dial and ordinary document flow. The closing plan selector uses a related wheel that turns to one of three positions when a plan is selected; pricing cards reflect that selection. Discount state is shared with the recommendation copy. Pricing enters as a short stagger; the footer arrow settles as it enters. No new claims or offers were introduced.

## Fourth pass — navigation and delivery
A full-screen editorial chapter menu continues the dark stage and steering symbol. The menu trigger becomes a compact fixed control after the opening, keeping long-page navigation and motion settings reachable. Native modal semantics plus explicit keyboard wrapping, Escape dismissal, focus restoration and target focus support keyboard use. A small steering marker travels along a drawn SVG route above the four real delivery milestones. Motion-off shows the complete route immediately. No extra pinning or time-gated content.

## Fifth pass — quieter content comes into motion
The language strip now reveals three typographic greetings in sequence. Optional services have a small drawn connection diagram whose labels and explanation follow the opened service. Ownership gets a key drawn into view and staggered copy. Launch, billing, FAQ rows, statement copy and footer receive finite local entrances. Billing rows also enter when expanded. All content remains readable by default; disabling motion reverts animation styles. No new offers or claims.

Checked at default desktop and 375×812: service selection updates the diagram, billing and FAQ expand, no horizontal overflow, and motion-off leaves greetings, diagram and key fully visible. JavaScript syntax checks pass; browser console is clean.

### Plans and responsive chapter instrument
Preserved the graphite/mint palette, Manrope/Georgia type and steering motif. Chosen: the three plans unfold into a stable comparison as native scroll advances, followed by their content and bottom rules. A pinned pricing carousel was rejected because it would slow comparison of the full inclusions. Mobile animates each plan in its normal vertical position. The former one-shot plan reveal is removed to avoid competing transforms.

Menu pointer entry and keyboard focus now turn the wheel, advance the orbit and update the chapter readout. A fine rule and arrow identify the previewed link, while aria-current continues to identify the actual page location. No added ambient loops or forced scroll. Motion-off resets plan styles and updates the menu immediately.

Verified: desktop plan progress reverses from 100% to 18/5/0% and returns to 100%; chapter focus changes wheel to 130 degrees and arc to 60% for Formules; mobile menu fits 375×812; stacked plans readable without overflow; static plans have opacity 1 and no transforms; discount still yields 100/250/740. JavaScript syntax passes and browser console is clean.

### Formules — one wheel, three routes
A dedicated native-scroll scene now introduces the pricing chapter. The three parts of a large steering wheel turn and separate into arches over Essentiel, Croisière and Signature, while the dark stage becomes the light pricing surface. Anime.js scrubs one paused timeline; rendering runs only on scroll/resize and skips unchanged progress. The original comparison remains below, with a persistent “Comparer les tarifs” anchor targeting #tarifs. #formules opens the full chapter.

Desktop uses a short sticky scene; mobile uses normal flow. Motion-off shows the complete three-route composition without pinning. Text switches between light/dark at a tested background threshold to avoid the low-contrast midpoint of a simultaneous color interpolation. All prices and offer terms are preserved.

Verified at default desktop and 375×812: intact wheel at 0%, separated arcs at 54%, three labels at 98%, direct comparison link and target focus, no horizontal overflow, readable static mode with all three labels fully visible. Browser console and JavaScript syntax checks pass.

### Correction — animate the actual pricing section
Supersedes the separate wheel-to-arcs Formules introduction above: that scene and its script/styles were removed. #formules once again targets the actual pricing section. The existing three complete plan cards now form a compact stack, stay sticky briefly while native scroll fans them into their original comparison, then release into normal flow. Shared `autopilot-pricing-motion.js` / `.css` serves Flow and the earlier Autopilot Night preview. Previous competing plan reveals are disabled only for these marked grids; menu behavior remains in its existing module.

Mobile uses normal vertical flow. Focus in the grid immediately opens all cards; motion-off restores styles and removes the extra scroll distance. No new dependencies or offer changes. Automated check: `node mockups/tests/pricing-motion.test.cjs` covers scroll limits, reversal, keyboard focus, static reset, and mobile progression. Flow visually checked at 1280×720 and 375×812, including the sticky midpoint, settled comparison, discount 100/250/740, and static reset; console clean. Both HTML wrappers/IDs checked. The old Night error tab was blocked by browser policy and was not visually rechecked.
