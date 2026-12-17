# Project structure

```
safa-portfolio/
|-- index.html          Home
|-- about.html          About and leadership
|-- education.html      Degree, CGPA, graduation year
|-- skills.html         Skill categories (tabs)
|-- projects.html       Filterable, expandable projects
|-- resume.html         Resume page; source of the PDF
|-- contact.html        Contact details and validated form
|-- README.md           Setup, checklist and limitations
|-- css/
|   |-- base.css        Fonts, colour variables, header, footer, buttons
|   |-- pages.css       Layout of individual pages
|   `-- responsive.css  Phone and tablet rules, print rules for the resume
|-- js/
|   |-- head.js         Marks that JavaScript is available
|   |-- main.js         Menu, active indicator, transitions, back-to-top
|   |-- projects.js     Filtering and expandable details
|   |-- skills.js       Skill category tabs
|   |-- contact.js      Form validation and email preparation
|   `-- vendor/
|       `-- jquery-3.6.1.min.js
|-- assets/
|   |-- fonts/          Cardo, DM Sans and their licences
|   |-- images/         portrait.jpg (placeholder) and favicon.svg
|   `-- resume/         Safa-Nayaab-Nabeel-Resume.pdf
`-- docs/
    `-- PROJECT-STRUCTURE.md
```

## How a page is put together

Every HTML file loads the three stylesheets and `js/head.js` in `<head>`, then
jQuery and `js/main.js` at the end of `<body>`. The Projects, Skills and Contact
pages add one script of their own. All paths are relative.

Without JavaScript, the navigation, project details and skill lists stay visible.
The contact form is replaced by an email link.
