# Design Reference Notes

Reference inspected: `assets/reference/portfolio-ui-reference.png`

## Overall Structure

The reference is a very tall, single-page portfolio on a nearly black background. It uses a centered desktop content frame with generous vertical spacing and thin horizontal dividers between major areas. The visible section order is:

1. Header/navigation
2. Hero
3. About Me
4. My Editing Process
5. From Editor to Creator timeline
6. Selected Work
7. `I DON'T JUST EDIT. I CREATE.` creator-content feature
8. Music & Content Promotion
9. Let's Connect contact section

## Header and Navigation

The header places the name `CALLEEN AGBAI` at the upper left, with `TROFIE` in yellow italic display text beside it. Navigation sits on the upper right and includes Work, Process, About, Journey, and Contact. Work is the active item, marked by a short yellow underline.

### 2. Hero Section

The hero is a two-column composition. The left side contains a yellow `Hello, I'm` eyebrow, a very large two-line `Calleen Agbai` heading, the yellow italic name `Trofie`, the role `VIDEO EDITOR • CONTENT CREATOR`, a short introductory paragraph, social links, and an outlined `VIEW MY WORK` button. The right side contains a large rounded-corner portrait image with a dark overlay and a centered play/showreel treatment.

For this project, the supplied hero asset is static. The visible play/showreel treatment in the reference conflicts with the current content rule and must not be placed over `assets/images/hero/hero-image.png`. The missing showreel asset is also not a reason to invent one.

## About Me

The About section uses a wide two-column layout: a large `ABOUT ME` heading on the left and multiple paragraphs of biography copy on the right. The heading is noticeably smaller than the hero name but remains a strong display element. The copy column is broad, with comfortable line height and a large gap before the next section.

The reference contains specific personal history copy. That copy should be treated as reference-only until verified, because the project rules prohibit inventing career history or other unavailable facts.

## Editing Process

`MY EDITING PROCESS` appears as a compact yellow-bulleted section label. Five numbered steps run horizontally across the desktop layout. Each step has a yellow line-art icon, a two-digit number, a short label, and a workflow screenshot beneath it. Yellow dotted arrows connect the steps. The five observed labels are Raw Footage, Cut & Arrange, Sound & Effects, Text & Graphics, and Final Edit.

On narrow screens, this horizontal sequence will need a deliberate adaptation, such as a vertically stacked sequence or a controlled horizontal scroller, while preserving step order and readable screenshots.

## Editor to Creator Timeline

A divider separates the process from `FROM EDITOR TO CREATOR`. A thin dotted horizontal line connects four yellow-outlined circular milestones. The reference displays years 2023, 2024, 2025, and 2026, each with a short title and explanatory copy beneath it.

Those dates and descriptions are visible in the reference but are not verified project data. They should remain excluded or be explicitly marked missing until confirmed.

## Selected Work

`SELECTED WORK` appears as a left-aligned section label with a yellow bullet. A `View all work` action sits on the right. Three wide cards appear in one desktop row. Each card uses a cinematic poster image, rounded corners, a small expand/action icon near the upper right, a play indicator and time near the lower left, and title/category text near the bottom.

The current local architecture supports these cards: each selected-work poster has a matching MP4. The actual poster files are PNGs in `assets/images/selected-work/`, not the missing `.webp` paths currently referenced by `data/projects.js`.

## Creator Content Feature

The next area is a dark rounded feature panel. The left side contains the two-line statement `I DON'T JUST EDIT. I CREATE.`, with `CREATE.` highlighted yellow, supporting copy, and a `SEE MY CONTENT` outlined action. The right side contains five narrow portrait content thumbnails arranged in a row, each with a small play/view indicator.

The supplied `creator-content` image and video pairs match this visual treatment. Any view counts visible in the reference are not verified data and must not be copied into the final site.

## Music and Content Promotion

A full-width black section begins with the large centered heading `MUSIC & CONTENT PROMOTION`. Two promotion stories are shown below, combining edit visuals with tall analytics screenshots and centered explanatory text. The supplied `promotion` directory contains the two cover images and two analytics screenshots needed for this section.

The reference includes performance numbers and named music/content details. These must be validated before use; the current audit records them as observed reference content only, not approved site data.

## Contact

The final section is a wide contact composition. The left side contains a large `LET'S CONNECT` heading and a centered paragraph. A portrait image appears on the right. Along the bottom are a short closing statement, TikTok, Instagram, email, and an outlined `LET'S CONNECT` action.

The project rules require TikTok, YouTube/YouTube Shorts, and email only. Instagram must be removed from any later implementation even though it appears in this reference. The current asset set includes TikTok, YouTube, and email icons, with no Instagram icon.

## Visual Language

- Background: near-black/black, with subtle panel contrast rather than a light page.
- Primary text: white.
- Accent: saturated warm yellow, used for the Trofie wordmark, bullets, active underline, arrows, icons, highlighted words, and outlined buttons.
- Typography: large clean sans-serif headings paired with an italic display treatment for `Trofie`; body text is bright, spacious, and easy to scan.
- Components: restrained rounded corners on image/card containers, thin borders, outlined yellow actions, and small line-art icons.
- Spacing: generous vertical gaps between sections; content aligns to a consistent wide desktop frame.

## Responsive Considerations

The desktop reference relies on wide two-column sections, five-step rows, four-point timeline rows, three-card work rows, and a five-thumbnail creator strip. A later responsive implementation will need to stack or scroll these groups, keep image aspect ratios stable, prevent long headings from colliding, and preserve clear tap targets. The hero image must remain a static image at every viewport size, while only selected-work and creator-content media receive video behavior.
