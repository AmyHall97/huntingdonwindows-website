# Project memory

## Product intent & audience

- Site is for Huntingdon Windows (free-survey.huntingdonwindows.uk); enquiry page (`index.html`) drives homeowners to book a free survey via buttons linking to `#form` and an embedded form.
- Thank-you page (`thank-you.html`) shown after enquiry submission; includes a calendar section for booking a 15-minute pre-appointment call.

## Brand personality & voice

- CTA copy style is direct, benefit-led (e.g. "Get Your No-Obligation Appointment").
- Confirmation copy on thank-you page is friendly and brief ("Thank you – your enquiry is in").
- Calendar-section bullets use short action phrasing ("Book your survey" rather than longer benefit phrasing).

## Visual design & UX direction

- Pill-shaped buttons; yellow reserved as accent for buttons and badges only — not headline text.
- Thank-you header uses `.p2-head` with `.eyebrow` pattern (small, letter-spaced labels); header background dark enough for white text.
- Responsive breakpoint: 768px. Global styles in `styles.css`; page-scoped classes (e.g. `.p2-head`) for page-specific tweaks.
- Long CTA labels must fit at 375px; wrapping to two lines acceptable — avoid `white-space: nowrap` on buttons with long text.
- Calendar section on thank-you page favors minimal supporting text: a heading plus three bullets; a descriptive sub-line under the heading was deliberately removed entirely (not just hidden).

## Decisions, constraints & rationale

- All 5 CTAs use identical wording, link to `#form`; no stale aria-label/title attributes.
- Hero button's `white-space: nowrap` removed so longer labels wrap on mobile.
- Thank-you eyebrow enlarged via `eyebrow--thanks` (~1.15rem mobile / 1.5rem ≥768px, white, letter-spaced), scoped to `.p2-head`.
- Calendar section edits: removed the descriptive line under the "Book Your 15-Minute Pre-Appointment Call" heading and shortened third bullet to "Book your survey"; heading, other bullets, and the calendar embed itself untouched.

## Open questions & assumptions

- No authoritative `.bolt/prompt` instructions exist yet; global preferences may be added later.
- Full brand palette beyond white text + yellow accent not yet recorded.
- The user's "2 visual changes" were inferred as the two calendar-section edits; confirmation of intent still pending.