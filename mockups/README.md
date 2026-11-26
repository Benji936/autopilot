# HaPilot design studies

Open index.html directly, or serve the project and open /mockups/.

Three French-language concept mockups use the customer-facing offers from https://claude.ai/artifact/XaAjPFaSe8JR6PANbuhtLH, read on 25 November 2026. Copy is adapted for a public-facing site. Internal budgets and roadmap are not included.

1. Le temps retrouvé: cream, brick red, editorial typography, animated clock and receipt.
2. La ligne directe: cobalt, pale yellow, transit-map explanation, animated SVG path.
3. Toujours ouvert: yellow, bottle green, shopfront illustration and message sequence.

Anime.js 4.2.2 is vendored locally (MIT license; https://github.com/juliangarnier/anime). Fonts load from Google Fonts. System fonts are used as fallback.

Implemented: concept switching, replay, offer anchors, expandable launch terms, responsive layout, reduced-motion preference support.
Scope: visual proposals, not a production site. Language labels are illustrative; translations, full RTL layout, contact forms, real WhatsApp integration and detailed service pages are not implemented. Demo messages are fictional and labelled.

Pricing reproduces the source document, not independently verified business or legal advice. No remaining launch-slot count is asserted.

## Expanded direction 02

Open `route-variations.html` for three variations with a shared, expanded French website:
- `?design=direct`: original cobalt split composition.
- `?design=atlas`: pale-yellow panoramic headline and wide route panel.
- `?design=night`: navy dispatch-style composition.

Added journey, pack inclusions, live monthly discount toggle, annual/no-commitment pricing, six add-on services, delivery timeline, ownership section, six FAQs, and an interactive pack selector. The simulated enquiry is user-triggered and stops after one journey. Reduced motion displays the route as text instead.

Checked all three layouts at 375, 768, 1024 and 1440px with no document overflow. Verified price toggle (100/250/740), pack recommendation, pricing disclosure and simulated route completion. Contact details, translations and production integrations remain out of scope for these mockups.

## Motion enhancement

Anime.js timelines now coordinate per-word headline entrances, SVG route drawing, arc-length station arrival pulses, trailing signal dots, and variant-specific map entrances. Night adds a scanning sweep; Atlas uses a perspective entrance. Pointer tilt is limited to fine-pointer desktop devices.

Page sections reveal once as they enter the viewport. Pricing, recommendations, disclosures and CTA arrows have finite interaction animations. A scroll-progress indicator tracks reading without changing native scrolling. The user can disable all effects using the motion toggle; prefers-reduced-motion selects the static path. Running sequences pause while the document is hidden. No endless decorative loops.

Validation: JavaScript syntax, 12 viewport/variant combinations, preserved SVG label positions, rapid switching, manual route completion, motion-off fallback and discount values. Browser console reported no errors during these checks.

## Autu Pilot naming exploration

`autu-pilot.html` preserves the three colour variants and expanded content, with the user's exact proposed spelling. Separate from the HaPilot exploration. Custom vector steering-wheel symbol: `autu-logo.svg`; new styles: `autu.css`.

The real-time 3D wheel is built procedurally in `autu-wheel.js` using Three.js 0.180.0 (MIT, vendored). It includes a torus rim, beveled extruded spokes, hub texture, metallic seams, bolts and stitching. Anime.js drives the finite entry and demo steering; horizontal pointer dragging, keyboard-accessible buttons, recentering and visible-scroll steering are implemented. Rendering settles and stops when idle, offscreen or hidden; pixel ratio is capped. Static SVG fallback handles WebGL creation failure. Motion controls and reduced-motion preference suppress animated steering.

Verified WebGL readiness and layout at 375, 768, 1440px across all three variants, steering/reset controls and motion-off reset. No console errors observed. This is a visual naming exploration, not a name/domain availability check.

## Autopilot: wheel-led entrance (current)

Open `autopilot.html`. Correct spelling is Autopilot. The previous naming-study layout also has corrected visible branding.

The new composition removes the prototype selector and makes the real 3D wheel the dominant opening object. A sticky 230svh (mobile 210svh) native-scroll sequence turns, scales and repositions it, then reveals the service proposition before the existing full website. An Anime.js timeline controls the Three.js pose; no wheel-event interception or scroll hijacking. Mobile moves the wheel upward; desktop moves it to the right. Direct services links bypass the entrance.

`autopilot.css`, `autopilot.js` and `autopilot-wheel.js` are isolated from prior variants. Reduced-motion and the motion toggle remove the pinned sequence and show a static opening. WebGL fallback uses the vector mark. The model renders after resize and timeline seeks, not on an endless frame loop. Design plan and critique are in `design-notes/autopilot-entrance.md`.

Entrance verification: no horizontal document overflow at 375, 768, 1024 and 1440px; WebGL ready; mobile and desktop transition frames visually checked. Motion-off collapses the entrance to one viewport. Direct-services anchor moves focus to the destination. Discount toggle still yields 100/250/740 ₪. No browser errors observed. Preview images: `autopilot-entrance.jpg` and `autopilot-reveal.jpg`.

## Autopilot — Flow (Prichard-inspired variation)

Open `http://127.0.0.1:4173/mockups/autopilot-flow.html` with the local server running from the project root. Separate prototype; earlier directions are preserved.

- Dark graphite, pale mint, editorial typography, light customer-journey demonstration.
- Real Three.js wheel transitions into 4,200 deterministic particles and a flowing ribbon, coordinated with Anime.js and native scrolling.
- Responsive wheel placement, motion toggle, OS reduced-motion support, SVG WebGL fallback, no permanent render loop.
- Full offer content, pricing discount, plan recommendation, native FAQ details.
- Browser checked at 375×812, 768×1024, 1024×768 and default desktop. No horizontal overflow. Discount returns 100/250/740; Croisière selection updates recommendation; FAQ expands; motion-off reduces entrance to one viewport; no console warnings/errors observed.
- Illustrative service screens, not client testimonials or working integrations. Contact and translations still require final studio details.

Design rationale: `design-notes/autopilot-flow.md`.

### Flow — extended animation pass
- Desktop showcase spreads three panels from a stack, draws their connection, stages the WhatsApp messages, and confirms the booking. Native scrolling drives an Anime.js timeline; replay runs once for 4.8 seconds and user scroll input interrupts it.
- Mobile keeps normal vertical flow with local panel/message reveals and a booking replay.
- Added masked heading reveals, rolling link labels, pointer-responsive wheel orientation, turbulent particle dispersal, animated section rules, timeline reveals, language-band parallax, smooth FAQ/service expansion, and brief price/selection feedback.
- Motion-off restores fully visible static content, removes showcase pinning, and hides replay. Reduced-motion preferences use the same static path. No perpetual ambient animation.
- Verified replay completion, FAQ open/close, pricing discount, Signature recommendation, mobile navigation, and static mode in-browser; no console warnings/errors observed.

### Flow — service chapters and plan steering
- Added a scroll-linked service dial, active-step caption, and four keyboard-accessible jump links. The four complete service descriptions remain visible in normal HTML.
- Added a matching closing selector wheel with three positions, selected-plan highlighting, a short pricing entrance, and a restrained footer-arrow reveal.
- Recommendations now reflect the footer-link discount: 100 / 250 / 740 ₪ monthly. Prices revert when the discount is unchecked.
- Verified step-4 anchor focus and active state, mobile step-2 focus/state, all plan selection/dial states, discounted Croisière and Signature recommendations, responsive overflow at 375px and default desktop, and instantaneous selection with motion off. Console clean.

### Flow — chapter menu and delivery route
- Added a full-screen chapter menu with a compact trigger available after the opening, active chapter indication, direct plan-selector access, and a synchronized animation toggle.
- Added an SVG delivery route with a steering marker and milestone highlighting driven by native scrolling.
- Browser-verified: open/close, Escape and focus restoration, forward/backward keyboard focus wrapping, section-link target focus, mobile menu fit at 375×812 without horizontal or vertical overflow, and static delivery route when animations are disabled. No console errors/warnings.
- Local stylesheet/script version query strings ensure refreshed previews load the current assets.

### Flow — content motion pass
- Added finite Anime.js reveals for greetings, optional services, launch offer, billing, ownership, FAQ rows, statement copy and footer.
- The optional-services diagram redraws and updates its three labels when a service opens. A drawn key reinforces client ownership.
- New module: `autopilot-content-motion.js`. Shares the existing animation preference and restores static styles when disabled.
- Verified mobile at 375×812 and desktop: no horizontal overflow, service label updates, billing/FAQ expansion, motion-off visibility, clean console and passing JavaScript syntax checks.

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
