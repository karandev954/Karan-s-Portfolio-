# Karan Chander | IT Portfolio

A responsive personal portfolio website built with plain HTML, CSS and JavaScript.
It presents my profile as a BS Software Engineering student at the University of Sindh, Jamshoro: education, skills, projects, a case study, training, and contact details.

This project was created for the *Professional IT Portfolio Development & Web Deployment* activity of the Parallel and Distributed Computing course (Department of Software Engineering, University of Sindh, Jamshoro).

- **Live website:** _add your Vercel / Netlify link here after deployment_
- **Source code:** https://github.com/karandev954/_add-your-repository-name_

## Sections

Home, About me, Career objective, Education, Technical skills, Projects, Case study, Experience and training, Certifications and courses, Achievements and awards, Resume / CV, GitHub and professional profiles, Contact, and a footer.

## Features

- Responsive layout for desktop, tablet and mobile (side menu on large screens, top bar with a Menu button on phones)
- Keyboard-friendly navigation with a "Skip to main content" link
- Accessible markup: one `<h1>`, logical heading order, `alt` text on images, visible focus styles
- The menu ticks off sections and highlights the current one while you scroll (small JavaScript file)
- Downloadable CV in PDF format
- No frameworks, no build step, no tracking

## Technologies

- HTML5
- CSS3 (custom properties, Grid and Flexbox, media queries)
- JavaScript (vanilla): mobile menu and active-section highlighting
- Google Fonts: Bricolage Grotesque and Atkinson Hyperlegible (SIL Open Font License)

## Project structure

```
portfolio/
├── index.html          # All page content and sections
├── css/
│   └── style.css       # Styling and responsive layout
├── js/
│   └── script.js       # Mobile menu and active-link highlighting
├── assets/
│   ├── images/         # Profile photo and project screenshots
│   └── cv/             # Karan-Chander-CV.pdf
└── README.md
```

## How to run locally

No installation is needed.

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Open `index.html` in a browser. Or install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

Alternative from a terminal (Python 3):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## How it is deployed

The site is a static website, so no build command is needed.

1. Push this repository to GitHub.
2. In Vercel or Netlify choose **Import from Git** and select this repository.
3. Framework preset: **Other / None**. Build command: empty. Output (publish) directory: the repository root (`.`).
4. Deploy. Every new commit on the main branch redeploys the site automatically.

## Credits and honesty note

- All personal information, education, projects and skills on the site are my own and are described truthfully.
- I planned the sections, supplied all the content and reviewed the result. The HTML, CSS and JavaScript code was written with an AI assistant (Claude) while I learn these languages.
- Fonts: Bricolage Grotesque and Atkinson Hyperlegible, from Google Fonts (SIL Open Font License).
- Profile photo: my own.

## Contact

Karan Chander, BS Software Engineering student, University of Sindh, Jamshoro
GitHub: https://github.com/karandev954
