---
name: web-design
description: Build and review responsive, accessible frontend pages using the project's actual visual direction, content, and technology.
---

# Project Web Design Skill

Use this lightweight project skill when creating, redesigning, or polishing a user-facing web page. It is a locally authored synthesis of selected practices from the linked upstream projects; it does not reproduce or install their complete skills.

## Workflow

1. **Understand the surface.** Inspect the existing files, stack, assets, audience, page purpose, and important interactions. Preserve established product facts and behavior. Do not invent testimonials, business claims, real-looking contact details, or proof.
2. **Name the direction.** Choose a visual idea that fits this specific content and visitor. Create a short design contract: audience, page job, primary action, information hierarchy, responsive behavior, and states. Do not force a stock template, palette, framework, or library.
3. **Build from the content.** Use semantic HTML and native controls where they fit. Establish a small set of role-based color, type, spacing, and radius tokens. Prefer one clear focal point and purposeful layout over repeated card grids, decorative badges, heavy shadows, or gratuitous effects.
4. **Make it usable.** Associate labels and help text with form controls; group related choices with `fieldset` and `legend`; provide keyboard access, visible focus, useful validation and status feedback, and sufficient touch targets. Use ARIA only when native semantics do not express the behavior. Never use color alone to communicate state.
5. **Adapt and animate with intent.** Start with the narrowest layout and let content reflow. Check 320, 390, 768, 1024, and 1440 CSS-pixel widths, plus 200% zoom. Keep one or two meaningful motion moments at most, use short ease-out transitions for entrances, avoid layout-shifting animation, and honor `prefers-reduced-motion`.
6. **Verify what shipped.** Parse/validate HTML, syntax-check JavaScript, test form controls and navigation, and inspect the rendered page at representative widths when a browser is available. Check overflow, contrast, focus, console errors, and success/error/empty states. State honestly which checks were and were not run.

## Finish checks

- Page title and landmarks make sense; heading levels are ordered and links/buttons have clear names.
- Body text reaches at least 4.5:1 contrast; large text and meaningful control graphics reach at least 3:1.
- Required fields, instructions, invalid values, success messages, disabled behavior, and reset behavior are clear.
- The page works without hover, does not clip at 320px, and remains usable with keyboard and reduced motion.
- Assets are original, licensed, or clearly marked as placeholders; external dependencies are justified.

## Related project skills

For a landing page, also read `../landing-page-design/SKILL.md`. This repository includes that upstream skill as a separate, licensed skill. Keep its conversion-page requirements scoped to a landing-page surface; preserve an educational/demo brief rather than inventing commercial proof or extra sections.

## Upstream references

These are references, not vendored code unless explicitly included as a separate skill. Consult their current instructions when available:

- https://github.com/elayadesign/ai-design-skills
- https://github.com/pbakaus/impeccable
- https://github.com/leonxlnx/taste-skill
- https://github.com/emilkowalski/skills
- https://github.com/addyosmani/agent-skills/tree/main/skills/frontend-ui-engineering
