# Roofing Giants & Ceiling Giants

A two-brand website published at https://roofing-giants.vercel.app and connected to https://github.com/RonanJaeger721/RoofingGiants.

## Run

Use Node.js 20 or later. No package installation or third-party runtime libraries are required.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Routes: `/`, `/roofing`, `/ceiling`.

```sh
npm run check
npm run build
```

The build produces `dist/`, including independently addressable roofing and ceiling routes. The included `vercel.json` specifies the build and output directory. Connect the supplied GitHub repository when authorised; no account, domain or deployment has been changed.

## Content and assets

- Red `#FB0506` and navy `#090E38` carry the original flyer colour sampling from this project.
- Roofing logo extracted from the supplied original artwork. The official Ceiling Giants logo was obtained from its Facebook profile on 3 December 2026.
- Shared phone numbers and address were explicitly approved: +263 78 922 1617, +263 77 725 9302, 56 Edinburgh Road, Borrowdale, Harare.
- Roofing email comes from the supplied flyer: roofinggiantsmarketing@gmail.com.
- Ceiling scope now includes gypsum, PVC, suspended and acoustic ceilings, repairs, custom designs and the previously supplied decorative stretch ceilings. These services were checked on the official Facebook page on 3 December 2026. Images are presented as design examples; no invented project locations, dates, testimonials, guarantees or counts.
- Photographs remain natural, with optimised WebP copies. Full-image gallery uses `object-fit: contain`. Contextual website compositions crop photographs; the gallery reveals their entire original frame.
- The supplied film is cropped to its central landscape content to remove the baked-in black bands. Playback is user-controlled; no autoplay audio.
- Local Inter fonts are bundled. Their licence is in `assets/Inter-LICENSE.txt`.

## Functional boundaries

The enquiry form validates required fields and prepares a WhatsApp message with the active brand, service, name, location and optional notes. The visitor reviews and sends it in WhatsApp. It does not claim delivery, send automatically, store personal data or depend on an unconfigured form endpoint. Calls and roofing email use direct links.

No analytics, tracking pixels, fabricated social account links, admin system or payments were added. Any future integrations, additional ceiling services, domain configuration can be added once supplied.

## Design direction

Three opening concepts were considered:

1. **Split photographic portal (chosen):** two unmistakable brand worlds, distinct authentic subjects, immediate route choice. On phones the two worlds stack vertically. It adds one deliberate decision before the complete brand page, matching the requested journey.
2. **Exterior-to-interior scroll reveal:** one shared building as a visual transition. Rejected because matching exterior/interior assets of the same building were not supplied.
3. **Large brand switcher over one immersive scene:** fast access, but the inactive identity would be less discoverable.

Primary methods: ST-05 split entry, ST-06 reversible scroll scenes, ST-08 contextual enquiries. Roofing has structural typography and project footage; ceilings use lighter typography, an arched room composition and a full-height botanical scene. Glass is restricted to navigation and photographic labels. No unnecessary WebGL, cursor replacement or scroll hijacking.

## Validation performed

- JavaScript syntax and production build pass.
- Three routes checked in the local browser at 320, 360, 375, approximately 390, 430, 768, 1024, 1366 and 1920 CSS pixel widths: no horizontal overflow or broken loaded main images.
- Rendered screenshots reviewed for the portal, both heroes, mobile navigation, services, scroll story, gallery, enquiry and film.
- Geometry review of the roofing hero at approximately 390, 1440 and 1728 widths found no spacing issues in the measured scope. This is not an audit of every element.
- Brand switching and browser back verified. Same-page anchor navigation preserves service selections after fixing its history handling.
- Gallery open, next, close and focus restoration checked. Native dialog supplies keyboard dismissal and focus containment.
- Mobile menu open and link close checked; Escape handling is implemented.
- Video playback verified: 576 × 324, approximately 83.4 seconds, no media error.
- Enquiry handoff verified with sample data: correct brand, service and phone destination. No message sent. Required-field validation and whitespace validation are implemented.
- No browser console errors observed in tested flows.
- Reduced-motion CSS and phone static-stage fallback are implemented and source-reviewed. OS-level reduced-motion emulation, network throttling, automated accessibility audits and live deployment checks were not performed.

The local development server is kept running for review. Stop it from its terminal with Ctrl+C when no longer needed.


## 3 December 2026 refinement

The opening now uses centered glass brand choices over a photographic background. Keyboard focus and pointer entry preview the selected brand background; reduced motion removes transitions. The original full brand journeys remain.

Ceiling business source: https://www.facebook.com/glorioushomes263 (profile description and December post). The current profile and December post confirm 56 Edinburgh Road; older gallery flyers list Finsure House, so the current agreed Edinburgh Road address was retained. No historical offer, warranty, rating or unverified claim was carried into the website.

Official logo source: https://www.facebook.com/photo/?fbid=1648999577237110&set=a.374032431400504
Installation photographs: Facebook photo IDs 1686644703472597 and 1686644700139264. Cropped logo and optimised image copies preserve the originals. No Facebook content was posted or modified.


## Opening motion and panel identity

The two portal panels carry their official logos, explicit section labels and direct entry links. The headline uses a sub-second word reveal; panels ease in by 14 pixels. Background photographs use a finite two-second transform each: roofing first, then ceiling. Pointer or keyboard choice cancels the automatic handoff; route cleanup cancels timers and animations. Reduced motion disables the automatic sequence and transformations. The brand pages retain their approved layouts.

Verified locally at 320, 360, approximately 390, 430, 768, 1440 and 1728 CSS pixels: no horizontal overflow and both panel logos loaded. Browser navigation into the roofing route passed with no console errors. Isolated motion checks covered the two-second duration, finite handoff, keyboard override and reduced-motion branch. OS-level reduced-motion emulation was not performed.


## Roofing Facebook content and contact correction — 3 December 2026

Source: https://www.facebook.com/profile.php?id=100084081586925. The profile and featured posts confirm Chromadek and IBR roofing for homes, schools and commercial properties, plus concrete tiles and Q tiles. Added those material details and an aligned tile-roofing enquiry option. No old offers, payment plans or unsupported performance claims were carried across.

Original tile installation photograph: https://www.facebook.com/photo.php?fbid=1065338396278870. Saved as roof-tile-installation.webp with natural framing and colour, replacing the gallery framework view already shown in the scroll story. No synthetic edits or subject removal.

User confirmed the shared WhatsApp number 0777 259 302 (international link 263777259302) and the website address 56 Edinburgh Road, Borrowdale, Harare. Those explicit details override older Facebook addresses. Both brand enquiry forms and visible WhatsApp links use that destination. The alternate telephone and Jaeger Media footer contact remain separate.

Verified locally: both brand enquiry forms prepare messages to 263777259302; the new full-frame tile photograph loads in the gallery; homepage and ceiling contact page have no horizontal overflow at approximately 390px; no console errors observed. No WhatsApp message was sent.


## Ceiling project gallery and films, 23 December 2026

The ceiling page has a Recent projects section (nine client photographs supplied on 20 December 2026) and two silent films cut from client footage. The earlier decorative gallery follows it unchanged under #designs. Photographs are uncropped, compressed copies of the originals with no retouching or generated imagery. The hall photographs show the same building at different stages, matched by its green walls, steel columns, brick opening and windows. The films omit the original soundtrack because the music licence is unknown.
