# AGENTS.md: design studio website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The scroll motion is CSS scroll-driven animations plus a small motion kit; there are no animation libraries.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavMenu.tsx`: `.nav__menu` `.menu` `.menu__close`
  - `components/ui/ContactForm.tsx`: `.contact__form` `.contact__status`
  - `components/ui/NewsletterForm.tsx`: `.footer__news` `.footer__note`
  - `components/ui/OffscreenSection.tsx`: the `is-offscreen` class on `#hero` and `#footer`
  - `lib/motion/scenes.js` hero: `.hero__aperture` `data-8b-section` `.statement__dot`
  - work: `.work__stage` `.work__window` `.work__track` `.case`
  - again: `.again__stage` `.again__head` `.again__wheel` `.partner`
  - studio: `.studio__collage` `.shot`
  - footer: `.footer__aperture` `.footer__period`
- `style={{ '--len': '5' }}` = characters in that display line, spaces included: `Hello` is 5, `Let's talk` is 10, `Bye` is 3.
- Section headings (and Open roles) end in a violet dot (`<span className="m-dot">`), not a typed full stop: keep the span when you change one. Hello and Bye use a round photo instead; case, partner, service, step and story titles have no dot.
- "Hello" in the hero is sized by its `--len` on phones only (wide screens use a fixed size), and "Let's talk" in contact by its own `--len`; "Bye" in the footer has a fixed size whatever its `--len` says. Keep Hello and Bye to one short word.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #0d0c11 (near-black bands and text), `--color-2` #ffffff (white bands, text on black), `--color-3` #6c3cff (violet dots, buttons, process ring, contact section), `--color-4` #efeef4 (pale cards for services and the form), `--color-5` #aaa7b4 (muted text on black), `--color-6` #5d5a67 (secondary text on white), `--color-7` #1f1d26 (dark base under photos); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Instagram, LinkedIn and Vimeo links in `components/sections/Footer.tsx`: now the networks' home pages; owner's target: your studio's profiles, or remove them.
- Case cards in `Work.tsx` and stories in `Journal.tsx`: now nothing (they are not links); owner's target: your case-study and article pages, by wrapping each card or story in a link.
- The contact form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `company`, `topic`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The newsletter form (`components/ui/NewsletterForm.tsx`, field `email`) sends nothing: the same, in its `submit()`, or delete it.
- The name Onda (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (26, Unsplash: hero 1, footer 1, work 5, again 6, capabilities 5, studio 5, journal 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Offices and cities: "Lisbon and Brooklyn" (metadata, phone menu in `NavMenu.tsx`, studio, FAQ "Where are you based?", contact, footer "Made in Lisbon and Brooklyn"); the two addresses (replaced with example streets) and the two phone numbers and two emails (replaced) in contact and footer.
- Clients and results in work: Northwind Bikes ("launched in eleven cities in a single spring"), Halden Bank ("a 120-year-old bank"), Copper & Oat bakery, Atlas Museum, Sola Sound ("sold out its first run in nine days"), and the lead "Five launches from the last two years. Every one of them is still growing."
- Long-term clients in again: Vela Air (Year 9), Kiln Coffee (Year 4), Larch Outdoor (Year 6), Tessera Games (Year 7), Civic Lab (Year 8), Marrow Health (Year 5, "across three hospital systems"), and "Most of our partners have been with us for more than five years".
- Team: "Ninety people", "keep Friday afternoons for our own experiments" (studio); open roles Senior product designer (Lisbon), Creative technologist (Brooklyn), Strategy director (Remote, Europe) and the careers email (studio, footer).
- Process and terms: a two-week listening sprint (method "Listen", FAQ "How does a project usually start?"), clients of "between fifty and five thousand people, plus a few public bodies", fixed fees per phase then a monthly team, "open about our rates on the first call", remote people "across Europe and the US east coast" (FAQ).
- Journal: four dated stories (1 October, 18 September, 30 August, 4 August 2026, with read times of 2, 6, 8 and 5 minutes), the event "Open Studio Night returns to Lisbon on 14 November" in "the old print hall", "three hundred nurses" and "six weeks of field research", a "forty-metre billboard".
- Service promises: "A real person reads every message and replies within two working days" (contact text and the form's success text in `ContactForm.tsx`); newsletter "once a month", "No spam, one email a month" (`NewsletterForm.tsx`).
- "© 2026 Onda Studio" (footer).

## Known limits
- The contact form and the newsletter field send nothing; they check the fields in the browser and show a status text.
- The phone menu needs JavaScript; without it the button cannot open the overlay, but the footer still links Work, Services, Approach, Studio and Journal.
- In a browser without CSS scroll-driven animations (Firefox today) and with reduced motion, the page shows its finished layout: case cards and long-term clients in grids, services as a plain list, the journal frame showing only the first story's photo. Hello still rises on load and the round photos turn, except with reduced motion.
- Some scroll rules count items with CSS `:nth-of-type`: the two statement lines, the five service cards (each of the first four shrinks under the next) and the four journal stories with their four frame photos. When you add or remove one of these, extend or trim the matching rules in `styles/scenes/capabilities.css` or `styles/scenes/journal.css`.
- During the hero to statement handoff the travelling round photo briefly crosses the statement lines before it lands; on phones, during the work to again handoff, the rising wheel briefly overlaps the right side of the again lead. Both clear before the transition ends.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Onda left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #0d0c11, `surface` #ffffff, `accent-violet` #6c3cff, `neutral` #efeef4, `muted-on-dark` #aaa7b4, `secondary` #5d5a67, `plate-dark` #1f1d26. Fonts: `font-gabarito`, `font-onest`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Navigation.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2` (inside: `.m-link__label`, `.m-link__arrow`);
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
