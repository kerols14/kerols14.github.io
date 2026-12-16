# Kerols Boutrous: IT portfolio website

Plain HTML and CSS. No build tools, no frameworks: open `index.html` in a browser to see it.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Home page: your name and the Projects, About and Contact menu |
| `projects.html` | The list of all your projects |
| `about.html` | About me page |
| `contact.html` | Contact page |
| `Kerols_Boutrous_Resume.pdf` | Your resume, linked from About and Contact |
| `menu.js` | Makes the Projects dropdown open on tap for phones |
| `projects/*.html` | One page per project |
| `style.css` | All the colors and fonts. Change a color at the top and every page updates |
| `images/` | Pictures used on the pages |

## How to edit

1. Open a file in a text editor (VS Code is free).
2. Search for `EDIT:`. Each one marks a spot for you to fill in.
3. The boxes with a teal line on the left (`class="mine draft"`) hold draft text written for you. Read each one and change anything that isn't true or doesn't sound like you, then change `class="mine draft"` to `class="mine"` to remove the draft label.
4. The dashed yellow boxes (`class="mine todo"`) are where your own explanation goes. Replace the questions with your answers, then change `class="mine todo"` to `class="mine"` and the dashed border goes away.
5. Save and refresh the browser.

## Add a new project

1. Copy one of the files in `projects/` (for example `home-network.html`) and rename it.
2. Change the title, description and plan inside it.
3. In `projects.html`, copy one `<li class="project">...</li>` block, paste it below the others, and change its link (`href`), title and summary.
4. Add the project to the Projects dropdown: in every page, find `<ul class="drop-menu"` and add a line like the others (`<li><a href="...">Title</a></li>`). Pages inside `projects/` start the link with `../`.
5. When a planned project is finished, change `<span class="status planned">Coming soon</span>` to `<span class="status done">Finished</span>` on both pages.

## Where it lives

This repository is published with GitHub Pages at https://kerols14.github.io. Any change pushed to the `main` branch goes live within a minute or two.

## How it was put online with GitHub Pages

1. Create a GitHub account and a new public repository named `yourusername.github.io`.
2. Upload everything in this folder (keep the `projects`, `images` folders and `style.css` next to `index.html`).
3. In the repository, go to Settings, then Pages, and set the source to the `main` branch, root folder.
4. After a minute your site is live at `https://yourusername.github.io`.

**Topics:** portfolio · IT support · HTML · CSS
