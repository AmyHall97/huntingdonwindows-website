# Project memory

## Product intent & audience

- Site is for Huntingdon Windows (free-survey.huntingdonwindows.uk); enquiry page (`index.html`) drives homeowners to book a free survey via buttons that link to `#form` and an embedded form.
- Thank-you page (`thank-you.html`) shown after enquiry submission; targets customers checking submission status on mobile and desktop.

## Brand personality & voice

- CTA copy style is direct, benefit-led, sentence/title case (e.g. "Get Your No-Obligation Appointment" replaced "Book Your Free Survey" across all 5 CTAs).
- Confirmation copy on thank-you page is friendly and brief ("Thank you – your enquiry is in").

## Visual design & UX direction

- Buttons are pill-shaped; yellow is reserved as accent for buttons and badges only — not headline text.
- Thank-you header uses `.p2-head` block with `.eyebrow` pattern (small, letter-spaced labels); header background is dark enough for white text.
- Responsive breakpoint: 768px. Global styles in `styles.css`; page-scoped classes (e.g. `.p2-head`) for page-specific tweaks.
- UX rule: long CTA labels must fit at 375px mobile width; wrapping to two lines is acceptable — avoid `white-space: nowrap` on buttons with long text.

## Decisions, constraints & rationale

- All 5 CTAs (hero button, form section heading, "How it works" button, "Why homeowners choose us" button, closing section button) use identical wording; all link to `#form`; no aria-label/title attributes carried old text.
- Hero button's `white-space: nowrap` was removed so the longer label wraps on mobile; design, colours, fonts, tracking, embedded form untouched.
- Thank-you eyebrow enlarged via `eyebrow--thanks` class (~1.15rem mobile / 1.5rem ≥768px, white, letter-spaced), scoped to `.p2-head`.
- Scope discipline: no new links/contact details on thank-you page; calendar embed there stays untouched.

## Open questions & assumptions

- No authoritative `.bolt/prompt` instructions exist yet; global preferences may be added later.
- Calendar embed styling/config on thank-you page not yet documented (assumed untouched).
- Exact full brand palette beyond white text + yellow accent not yet recorded.