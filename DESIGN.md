---
name: Phoolon Ki Holi
description: A devotional festival invitation on cream paper with a photographic archive.
colors:
  wine: "#64263d"
  rose: "#9f3c4c"
  gold: "#ae7944"
  paper: "#faf4e8"
  cream: "#fffaf0"
  ink: "#382b2b"
  muted: "#695854"
  line: "#d9c9b2"
typography:
  display:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(5.4rem, 8.7vw, 8.65rem)"
    fontWeight: 600
    lineHeight: 0.84
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Cormorant, Georgia, serif"
    fontSize: "clamp(2.8rem, 4.5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.035em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  photo: "3px"
  field: "4px"
  button: "5px"
components:
  button-primary:
    backgroundColor: "{colors.wine}"
    textColor: "#fff9ea"
    rounded: "{rounded.button}"
    padding: "13px 21px"
  button-small:
    backgroundColor: "{colors.wine}"
    rounded: "{rounded.button}"
    padding: "9px 16px"
  text-link:
    textColor: "{colors.wine}"
  input:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "11px 13px"
  nav-link:
    textColor: "{colors.ink}"
  event-detail:
    backgroundColor: "{colors.wine}"
    textColor: "#fff2d9"
---

# Phoolon Ki Holi

## Overview

**Creative North Star — The printed festival invitation**

The page opens like a printed festival invitation. Wine-coloured lettering and a painted Laddu Gopal share the cream paper, with the miniature enclosed by a gold-edged temple arch. Farther down the page, photographs from the organiser’s archive show families, flowers and worship in Howrah.

- Cormorant headings with rose-coloured italic emphasis
- Fine ruled borders and a flower emblem
- Rectangular archive photographs with captions below

## Colors

Wine carries headings, primary actions and the full-width event band. Rose accents italic words, the brand flower and active navigation underlines. Gold marks the ornament beneath the arch. Paper fills the page, with lighter cream on navigation, form fields and the footer. Ink and muted brown distinguish labels from supporting copy. Fine sand-coloured rules divide sections.

## Typography

Set the festival name in Cormorant semibold with the second phrase in medium italic. On wide screens it sits on an indented second line. On phones it runs inline and wraps to fit. Use the same serif for section headings, photo titles and event values. Set instructions, controls and captions in DM Sans. The short Hindi invocation uses a serif fallback and a fine rule on either side.

## Layout

The main container tops out at 1248px, with side gutters of 48px on desktop, 30px below 961px and 20px below 761px. The invitation pairs two equal columns. At 760px and below the copy centres above the illustration, the organiser occupies a full row in the event band and the archive moves to two columns. At 380px and below the archive uses a single column and side gutters narrow to 15px.

## Elevation & Depth

Paper tones, fine outlines and the double border on the event band define the sections. The gallery viewer uses an opaque cream frame over a dark translucent backdrop so the selected photograph holds attention.

## Shapes

Use the cusped temple arch for the painted miniature. Nested gold and pale borders follow its outline. Photographs have small-radius rectangular crops. The radial flower repeats in the wordmark, at the edges of the invitation and below the arch.

## Components

- **Primary action.** A wine button pairs a short label with a directional icon. Hover lightens the fill and lifts the desktop button by 1px. The compact variant fits the navigation bar.
- **Text links and navigation.** Secondary actions pair a fine underline with an arrow or calendar icon. Navigation uses a rose underline for hover and current page. On phones a menu button reveals the links below the header.
- **Event details.** Pale gold icons introduce small tracked uppercase labels above cream serif values. Fine rules divide the entries.
- **Archive.** Each thumbnail sits above a serif title and directional arrow. The gallery opens the selected photo in a dialog with previous, next and close controls.
- **Form fields.** Place the label above a cream field with a warm outline. Use muted text for help and rose for form alerts. Keyboard focus uses a 3px gold outline offset by 4px.

## Do's and Don'ts

- Do use the organiser’s photographs for past celebrations.
- Do keep the provisional date qualifier beside the date.
- Do honour reduced-motion preferences when styling interactive states.
