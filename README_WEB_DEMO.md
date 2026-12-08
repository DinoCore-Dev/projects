# SW20261201_WebSystem — HTML5 form & header demo

Download the complete package as [`SW20261201_WebSystem.zip`](SW20261201_WebSystem.zip?raw=true). This is a small, dependency-free static page for learning semantic HTML, forms, responsive CSS, and lightweight JavaScript. **Amihan Brew House is a fictional sample business**; its sample address and copy are not a real listing.

## Files

- `header.html` — semantic page structure, original inline SVG logo, business header, form examples, and HTML5 tag guide.
- `style.css` — mobile-first layout, design tokens, responsive breakpoints, focus states, and reduced-motion behavior.
- `script.js` — password reveal, live control previews, local-only sample submission, and reset behavior.
- `.agents/skills/web-design/SKILL.md` — a small, project-local design workflow distilled from the references below.
- `.agents/skills/landing-page-design/SKILL.md` — the provided landing-page skill file from Elaya Design's repository. Its MIT license is included beside it.

Keep all three frontend files in the same folder. There are no external fonts, libraries, APIs, or build steps.

The supplied `landing-page-design` Agent Skill is already at `.agents/skills/landing-page-design/SKILL.md`; its MIT license and the local web-design checklist are included in the repo and ZIP. For an agent that supports the Skills CLI, the upstream install command is `npx skills add elayadesign/ai-design-skills --skill landing-page-design`.

## Run it locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/header.html` in a browser. Alternatively, open `header.html` directly; a local server is preferable for consistent browser behavior.

## Try the controls

- Enter a name and valid email, then submit to see an in-page confirmation. The form does not send or save personal data.
- Try the password Show/Hide control, date and time pickers, select menu, datalist suggestions, color picker, range slider, textarea, and file picker.
- Submit an invalid email to see the browser's built-in validation, then reset the form.
- Use Tab and Shift+Tab to check keyboard focus; open the HTML5 disclosure near the end of the page.
- Check the page at 320, 390, 768, 1024, and 1440 CSS pixels, and zoom to 200% to look for clipping.

## Design references

The implementation applies ideas from these public repositories without copying their full skill packages into this school-project repository. The attached `landing-page-design` skill is included separately, with its license:

- [elayadesign/ai-design-skills](https://github.com/elayadesign/ai-design-skills) — source of the included `landing-page-design` skill.
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) — deliberate visual hierarchy, focused polish, accessibility and rendered-result checks.
- [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) — product-specific art direction, concise copy, restrained motion, and responsive QA.
- [emilkowalski/skills](https://github.com/emilkowalski/skills) — purposeful interaction motion rather than decorative animation everywhere.
- [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills/tree/main/skills/frontend-ui-engineering) — semantic structure, keyboard support, UI states, and responsive verification.

For their full, current instructions, use the upstream repositories. This demo only includes the small, original project-local workflow in `.agents/skills/web-design/SKILL.md`; external skill tools and dependencies are not installed by this page.
