---
name: ui-design
description: Simple UX and UI rules for small web pages (layout, hierarchy, forms, feedback, colour and responsive behaviour). Use it when designing, building or reviewing the interface of a page.
---

# UI design

## Goal

Pages that a person understands at a glance, can use without instructions, and that look finished rather than like a prototype.

## When to use it

- Designing or building the interface of a new page.
- Changing how an existing page looks or behaves.
- Reviewing whether a page is clear and usable.

## Procedure

1. **One main thing per screen.** Decide what the user came to do and make it the most visible element. Everything else is secondary and looks secondary.
2. **Hierarchy.** One `h1` per page, then `h2` for sections. Use size and weight to rank content, at most three text sizes. Related items sit close together; unrelated ones are separated by space, not by lines or boxes.
3. **Layout.** Content centred with a maximum width so lines stay readable. Use one spacing scale (for example 4, 8, 16, 24, 32 px) and take every margin and padding from it. Align elements to the same edges.
4. **Colour.** One neutral palette for text and backgrounds and one accent colour for the main action. Use red only for errors and destructive actions. Never rely on colour alone: add text or an icon. Text must have a contrast of at least 4.5:1 against its background.
5. **Typography.** One font family, the system one. Base size of 16 px or more, line height around 1.5 for running text.
6. **Controls.** Anything clickable is a `button` or a link, with visible text that says what it does ("Save changes", not "OK"). One primary button per view; the others are quieter. Destructive actions look different and ask for confirmation.
7. **Forms.** Every field has a visible `label` above it. Group related fields. Mark what is optional. Show errors next to the field, in words, and keep what the user typed.
8. **Feedback.** Every action answers: the screen updates, or a message says what happened. Show a loading state when something takes time, an empty state when there is no data, and an error state with what to do next.
9. **Responsive.** Design the narrow screen first: a single column that works from 360 px. No horizontal scroll of the page at any width. Touch targets of at least 44 px.
10. **Accessibility.** Everything works with the keyboard, in a logical order, with a visible focus. Images and icons have a text alternative. Respect `prefers-reduced-motion`.
11. **Consistency.** The same thing looks and behaves the same everywhere: same button styles, same wording, same place for the same action.

## Expected result

When building: a page that follows every rule above.

When reviewing: `PASS` if no step finds a problem. Otherwise `CHANGES_REQUIRED` with one line per problem: file, line, what is wrong and what is expected.
