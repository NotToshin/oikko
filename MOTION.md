# Quiet Confidence

The language switch stores the selected language locally. Bengali text is in app/bn.json, keyed by English copy. The dashboard is served as optimized WebP. Its source is in docs/source. The first two phone screens have a status row. The session loader and 404 share the animated mark. React ViewTransition animates the main region where supported. The glass navigation stays outside the scrolling wrapper. Desktop pointer effects and the footer reveal use the same reduced-motion settings as the other GSAP effects.

## Plan by section

Keep the shared navigation available from first paint. Use masked hero lines, then supporting copy, with a longer dashboard and button sequence on Home. Finish each page with a staggered membership banner and footer.

| Page | Motion in reading order |
| --- | --- |
| Home | Dashboard entrance, introduction and trust group, sequential model cards, reporting and device masks, benefit list, FAQ |
| About | Story, grouped target figures, mission illustration and disclosures, value cards and leadership profiles |
| How It Works | Sequential steps and rail, user-selected phone preview, registration cards, contribution and allocation illustrations, sharing cards, withdrawal connectors |
| Investments | Model and business cards, directional sector transitions, immediate risk and benefit text |
| Resources | Guide and cards, FAQ, article previews and expandable teasers |
| Career | Staggered vacancies and Apply feedback |
| Contact | Heading, form focus and submission feedback, contact cards |

Use native page entry, one viewport observer per route and CSS interaction states. Keep disclosures native and financial amounts literal. Manual selection stays active until the next scroll step.

## Implementation

Each page mounts PageMotion after hydration. It observes existing elements, assigns sibling stagger order when a group enters, then stops observing each revealed element. Route changes and motion preference changes disconnect the observer and clear its attributes. All content defaults to visible. The hero starts through CSS at first paint. Two line groups follow the existing explicit break, so mobile wrapping remains natural. The homepage uses a temporary visual copy for typing, hidden from assistive technology.

The menu morphs between its existing icons, reveals links in sequence and dismisses on selection, outside press, focus exit, history traversal or Escape. It remains a nonmodal dropdown with native page scrolling. Link underlines, arrow shifts, subtle press feedback, interactive card elevation, focus rings and form states share CSS timing. The contact form reserves space with an inert copy of the same fields while query parameters resolve. Submission still uses the existing SMTP handler.

At 960px and below, reveal travel drops from 24px to 14px and stagger from 80ms to 55ms. Hover effects require a fine hover-capable pointer. The member preview uses the supplied overview SVG with keyboard-accessible buttons that open a membership invitation. The introduction types as the reader scrolls. The former sector diagram has been removed. Masks reveal the bars in the existing chart artwork. On screens at least 961px wide and 580px high, the phone stays centered while scrolling through six steps. Smaller screens retain manual controls. Reduced motion disables animations, transitions and smooth scrolling. Focused controls stay readable. Disclosure height transitions use native details support where available and fall back to instant disclosure elsewhere.

## Scope and files

- Added app/motion.css, app/motion.tsx, motion-qa.mjs, postcss.config.mjs and this report.
- Updated app/layout.tsx, app/nav.tsx, app/ui.tsx and app/globals.css for shared motion and reduced-motion behavior.
- Updated app/how-it-works/journey.tsx, app/how-it-works/page.tsx, app/how-it-works/page.module.css, app/investments/carousel.tsx, app/contact/form.tsx and app/contact/page.tsx for local interactions.
- Updated qa.mjs, next.config.ts, package.json and package-lock.json. A concurrent change selected Webpack for production. Its output lacked Tailwind utilities under the Turbopack-only rule. The matching @tailwindcss/postcss 4.3.3 development dependency now processes Tailwind across both builds.

CSS and IntersectionObserver handle the shared entrances. Page transitions use the incoming hero so route changes, anchors and browser history never wait for an exit sequence. The desktop walkthrough tracks scroll position. Risk and benefit lists remain readable. The public pages omit unverified leadership cards and show short educational notes. Financial projections and mock dashboard values never count up.

## GSAP follow-up

The site now uses GSAP 3.15.1. The previous verification below describes the initial CSS implementation.

- In app/writing.ts, the hero erases “Collective Savings”, types “Ethical Investing” and “Shared Growth”, then returns to the original phrase. It runs one cycle, pauses offscreen and keeps the original accessible heading. Flip eases the position of “Through” between phrases.
- ScrollTrigger controls the introduction in both languages. SplitText keeps each word intact, and the reveal takes one step per grapheme. The heading stays readable without JavaScript.
- In app/enhance.ts, ScrollSmoother runs on desktop above 1100px with a fine hover pointer. The shared wrapper persists across route changes. Mobile and reduced-motion visitors retain native scrolling. Reduced motion also keeps both text blocks static.
- DrawSVG and MotionPath animate existing button arrows on fine-pointer hover and keyboard focus. MorphSVG turns the menu strokes into the close icon. Flip moves the investment sector cards while excluding the card that wraps around.
- The browser checks in motion-qa.mjs cover the new hero text, writing progress, restored paragraph height and completion of scroll effects. Run them against the local production server, along with qa.mjs for reduced-motion coverage.

### GSAP verification

The production build, lint and whitespace checks passed. Chrome passed the motion suite on all seven pages at 1440 × 900 and 390 × 740 with touch emulation on the smaller viewport. The suite checked the first phrase change, the introduction's writing state and restored height, navigation, keyboard disclosures and reduced-motion switching. The reduced-motion layout suite passed 70 page and width combinations. Separate desktop checks covered button paths, card movement, anchor destinations and history scroll restoration.

## Initial CSS verification

The final Webpack production build, TypeScript compilation, ESLint and git diff --check passed.

Run npm run build and npm start -- -H 127.0.0.1 -p 45082, then run node qa.mjs and node motion-qa.mjs in a separate terminal with Chrome installed. Use QA_NO_SMTP=1 only for an unconfigured local server. The latter test script saves resized captures under .next/cache. The baseline was built separately from commit 5a5b80e.

- All seven routes passed 1920, 1440, 1280, 1024, 768, 430, 390, 360, 375 and 320px checks with reduced motion, including image decoding, font availability and document overflow. The resized full-page captures at 1440 and 375 matched the original 14 PNGs byte for byte. This comparison uses thumbnails, so it cannot certify individual full-resolution pixels. Reviewed each desktop page beside its supplied SVG. Existing reference differences, including the newer logo and page heights, remain.
- Motion-enabled Chrome passed all seven routes at 1440 and touch-emulated 390px. Checks covered two hero line starts per load, visible resting elements, footer triggers, keyboard disclosure, mobile menu, history navigation, quick route changes, runtime reduced motion and unexpected console errors. Job prefill, anchors, carousel, walkthrough selection, validation and the unconfigured SMTP error were exercised separately. No live email was sent.
- Local unthrottled samples after the form fix showed 40–788ms for observed largest contentful paint and a maximum initial layout shift score below 0.001. The Contact sample at 390px went from 0.207 to 0. These short, partly cached observations do not measure field performance, INP, sustained frame rate or heap retention. Physical devices, other browser engines and assistive technology remain untested.
- The existing development server served the updated Home page and supported navigation, reduced-motion switching and keyboard focus tests. An additional dev instance was refused because that server already owned the workspace. A final focus adjustment was checked on the development server to prevent card entrances replaying after Tab.
