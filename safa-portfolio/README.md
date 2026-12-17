# Safa Nayaab Nabeel: portfolio website

A seven-page portfolio for a Web Technology assignment, built with HTML5, CSS3,
vanilla JavaScript and jQuery. No framework, build step or server is needed.

## Before you submit

- [ ] **Add your photo.** `assets/images/portrait.jpg` is currently a labelled
      placeholder. Replace it with your photograph, saved as a JPG with exactly
      that name. No code changes are needed, and the photo is not cropped.
- [ ] **Senior Fullstack Design Hub:** add its description and stack in
      `projects.html` (search for `id="design-hub"`).
- [ ] **VisualVault:** add the repository link in `projects.html`
      (search for `Repository link not yet added`).
- [ ] **Click each external link** (GitHub, LinkedIn, TRACE 2.0, AtmosIQ, Replit).
      They were copied from your details but have not been opened or verified.
- [ ] **Read every page** and confirm each statement about you is accurate,
      including the skills list and the interests on the About page.

## Open in VS Code and run

1. Unzip the archive.
2. In VS Code choose **File > Open Folder** and select `safa-portfolio`.
3. Run it in any one of these ways:
   - **Live Server (recommended):** install the *Live Server* extension, then
     right-click `index.html` and choose **Open with Live Server**.
   - **Python:** in the VS Code terminal run `python -m http.server 8000`
     (or `python3`), then open <http://localhost:8000>.
   - **No tools:** double-click `index.html`.

jQuery and the fonts are stored inside the project, so it works offline. Only
the external links need internet.

## Interactive features and where jQuery does the work

Read these files before a viva so you can explain them in your own words.

| Feature | File | jQuery used |
|---|---|---|
| Mobile menu (also closes on Escape or outside click) | `js/main.js` | `slideDown`, `slideUp`, delegated `on` |
| Sliding active-page underline | `js/main.js` | `position`, `outerWidth`, `animate` |
| Page fade between documents | `js/main.js` | `addClass`, delegated click |
| Back-to-top button | `js/main.js` | `scrollTop`, `toggleClass`, `animate` |
| Project filtering | `js/projects.js` | `filter`, `data`, `fadeIn` |
| Expandable project details | `js/projects.js` | `closest`, `slideDown`, `slideUp` |
| Skill category tabs (click or arrow keys) | `js/skills.js` | `attr`, `index`, `eq`, `fadeIn` |
| Contact form validation and counter | `js/contact.js` | `val`, `toggleClass`, `grep` |

## Editing

- **Colours and fonts:** the variables at the top of `css/base.css`.
- **Header, navigation and footer:** these are repeated in all seven HTML files,
  so change every file.
- **Resume PDF:** edit `resume.html`, open it in Chrome, press Ctrl+P (Cmd+P on
  Mac), choose **Save as PDF**, A4, default margins, **Headers and footers off**,
  and overwrite `assets/resume/Safa-Nayaab-Nabeel-Resume.pdf`. Check it is still
  one page. The HTML and PDF do not update each other automatically.

## Limitations

- The contact form does **not** send or store anything. It validates the input,
  then prepares an email that the visitor sends from their own email app. If no
  email app is set up, the **Copy message** button is the alternative.
- Project descriptions are short because they use only confirmed facts.
- Tested in Chromium only. Check it once in the browser your lecturer will use.

## Third-party files

- jQuery 3.6.1, MIT licence (<https://jquery.org/license>)
- Cardo and DM Sans fonts, SIL Open Font Licence (see `assets/fonts/`).
  The three DM Sans files are fixed weights made from the variable font.
