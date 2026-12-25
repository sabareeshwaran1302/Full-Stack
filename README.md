# Full Stack Development Laboratory Practical Record

A static practical record website for the Full Stack Development laboratory, built with plain HTML, CSS and JavaScript. It is hosted with GitHub Pages, so the record can be opened and printed from any device.

## Live site

**Home page:** https://sabareeshwaran1302.github.io/Full-Stack/

| Page | Link | Contents |
| --- | --- | --- |
| Home | https://sabareeshwaran1302.github.io/Full-Stack/ | Student information, record progress, table of contents and search |
| Experiment 01 | https://sabareeshwaran1302.github.io/Full-Stack/experiment1.html | Study on Implementing and Installing Node.js, Express.js, Angular and React.js |

## Features

- **Record summary** – cards show the number of experiments logged, completed and pending.
- **Table of contents search** – filter experiments by title, number or date as you type.
- **Progress tracking** – mark an experiment as completed on its page, and the status badge on the home page updates.
- **Light and dark theme** – toggle in the header; the choice is saved in the browser.
- **Print-friendly layout** – a "Print record" button and a dedicated print stylesheet for clean lab record printouts.
- **Experiment sidebar** – section links on the experiment page, with the active section highlighted while scrolling.
- **Reading progress bar** – thin bar at the top of the experiment page shows how far you have read.
- **Copy buttons** – one-click copy for every command and code block.
- **Responsive and accessible** – works on mobile and desktop, with keyboard focus styles and a skip-to-content link.

## Project structure

```
Full-Stack/
├── index.html          Home page: student details, summary cards, table of contents
├── experiment1.html    Experiment 01 record
├── theme.css           Shared colours, header, buttons and footer
├── style.css           Home page layout
├── experiment.css      Experiment page layout and code block styles
├── print.css           Print layout for both pages
├── favicon.svg         Site icon
├── js/
│   ├── theme.js        Theme toggle and print buttons
│   ├── progress.js     Stores completed experiments and updates the summary
│   ├── home.js         Experiment search on the home page
│   ├── toc.js          Sidebar highlight and reading progress bar
│   └── copy.js         Copy buttons for code blocks
└── README.md
```

## Local preview

No build step is needed. Either open `index.html` directly, or run a local server from the project folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Browser storage

The site does not use a backend or send data anywhere. Two small values are saved in the browser with `localStorage`:

- `fs-theme` – selected colour theme (`light` or `dark`)
- `fs-lab-progress` – experiments marked as completed

Clearing the site data of the browser resets both values.

## Adding a new experiment

1. Copy `experiment1.html` to `experiment2.html` and update the title, experiment number and content.
2. Set `data-experiment="2"` on the `<body>` tag so progress is saved for that experiment.
3. Add a row for the experiment in the table on `index.html` with `data-experiment="2"` and a `<td data-status>` cell.
4. Add the new page link to the header navigation on both pages.

## Deployment

GitHub Pages is configured in **Settings → Pages** with **Deploy from a branch**, branch `main`, folder `/(root)`. Every push to `main` publishes the updated site automatically.

## Author

Sabareeshwaran V. · Register No. 2025503539 · Class CT · Batch A · Academic Year 2026–2027
