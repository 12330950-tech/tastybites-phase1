# TastyBites - CSCI426 Phase 1

A responsive React restaurant ordering frontend based on the supplied **TastyBites.zip**. The original six dishes, descriptions, prices, food photographs, and warm beige direction are retained. The two-page reference is developed into the five-page frontend required by the assignment.

## Project links

- [Live TastyBites website](https://12330950-tech.github.io/tastybites-phase1/)
- [GitHub source repository](https://github.com/12330950-tech/tastybites-phase1)
- [Project report PDF](docs/TastyBites_Phase1_Report.pdf)
- [First successful build and deployment](https://github.com/12330950-tech/tastybites-phase1/actions/runs/48446094695)

**Group members:** Hadi and Darwish. Their actual contribution details are awaiting confirmation in `docs/CONTRIBUTIONS.md`.

## Pages and behavior

| Page | Route | Purpose |
| --- | --- | --- |
| Home | `/#/` | Restaurant introduction, featured dishes and clear menu entry. |
| About | `/#/about` | Restaurant concept and food values. |
| Features | `/#/features` | Explain browsing, cart editing and demo order tracking. |
| Contact | `/#/contact` | Validate a contact form and show a local message preview. |
| Menu | `/#/menu` | Search/filter six dishes, edit a cart, place a demo order and track it. |

The Menu page includes the cart and tracker; these are views of the same dynamic page. Cart quantities, exact USD totals and the latest demo order are saved in the current browser. Tracking advances through Confirmed, Preparing, On the way and Delivered with an explicit demonstration control.

**Phase 1 boundaries:** this is a frontend demonstration. It does not send orders or contact messages to a restaurant, take payment, or run a backend/database. Contact input is not saved. A browser that blocks local storage can still use the app until the tab is closed.

## Run locally

Install Node.js 24 and npm. Clone the published repository and run the application:

```bash
git clone https://github.com/12330950-tech/tastybites-phase1.git
cd tastybites-phase1
npm ci
npm run dev
```

If the source folder is already downloaded, open a terminal in the folder containing `package.json` and begin with `npm ci`.

Open the local URL printed by Vite, normally `http://localhost:5173`. Use `Ctrl+C` in the terminal to stop it. On a phone connected to the same network, use the Network URL printed by Vite while the computer remains running.

Build and preview the production frontend:

```bash
npm run build
npm run preview
```

The production files are written to `dist/`. The preview URL is normally `http://localhost:4173`. Serve these files over HTTP; do not open `index.html` by double-clicking it.

Run the focused cart/order checks:

```bash
npm test
```

## Screenshots of the delivered UI

### Home - desktop

![Desktop home page](docs/screenshots/home-desktop.png)

### Menu and cart - desktop

![Menu and cart on desktop](docs/screenshots/menu-desktop.png)

### Home and menu - mobile

<img src="docs/screenshots/home-mobile.png" alt="Home page at a 390-pixel mobile width" width="260" />
<img src="docs/screenshots/menu-mobile.png" alt="Menu page at a 390-pixel mobile width" width="260" />

### Demo order tracking

![Demo order tracker](docs/screenshots/order-desktop.png)

### Other required pages

![About page](docs/screenshots/about-desktop.png)
![Features page](docs/screenshots/features-desktop.png)
![Contact page](docs/screenshots/contact-desktop.png)

## Source structure

| Path | Responsibility |
| --- | --- |
| `src/App.jsx` | Five routes, navigation focus and page titles. |
| `src/pages/` | Home, About, Features, Contact and Menu. |
| `src/components/` | Reusable navigation, footer, icons and ordering UI. |
| `src/data/menuItems.js` | One catalog for the six reference dishes; prices stored as integer cents. |
| `src/context/ShopContext.jsx` | Shared cart/order state and guarded browser persistence. |
| `src/lib/shop.js` | Pure cart calculations, stored-data validation and order transitions. |
| `src/styles/` | Responsive layouts, theme and accessible states. |
| `public/images/` | Original supplied TastyBites imagery. |
| `tests/` | Focused Node tests for the cart and order flow. |
| `docs/` | Report, screenshots, requirement mapping, references and contribution form. |
| `.github/workflows/deploy.yml` | Install, test, build and deploy to GitHub Pages. |

React, React DOM, React Router, Vite and the React Vite plugin are pinned in `package.json` and `package-lock.json`. No API key or environment file is needed. Hash routing and relative asset URLs allow the same build to run under a GitHub Pages repository path.

## Git history and GitHub Pages

**Publication status:** the source is published on [GitHub](https://github.com/12330950-tech/tastybites-phase1), and the frontend is live on [GitHub Pages](https://12330950-tech.github.io/tastybites-phase1/).

The [first deployment workflow](https://github.com/12330950-tech/tastybites-phase1/actions/runs/48446094695) completed successfully. It installed the locked dependencies, ran the tests, built the frontend, and deployed `dist/`. All five published pages were checked, followed by a complete demo order and refresh-persistence check. The observed results are recorded in `docs/VALIDATION.md`.

The workflow in `.github/workflows/deploy.yml` runs when changes are pushed to `main` and can also be started manually from GitHub Actions. GitHub Pages is configured to publish through this workflow. Its technical documentation is listed in `docs/REFERENCES.md`.

The [repository history](https://github.com/12330950-tech/tastybites-phase1/commits/main/) records the actual file uploads and later documentation changes. View the same history locally with `git log --oneline`. Any development bundle supplied in a separate download is a separate history record; it is not needed to clone or run this published repository.

## Before course submission

1. Review the report at `docs/TastyBites_Phase1_Report.pdf` and the source code.
2. Review `docs/CONTRIBUTIONS.md`: Hadi and Darwish are listed as group members. Confirm their actual contributions before submission.
3. Use the verified repository and live website links recorded in `docs/SUBMISSION.md`.
4. Submit the PDF and GitHub link through Google Classroom as specified in the assignment. No Classroom submission has been performed.

## Reference and acknowledgments

The supplied TastyBites ZIP is the starting reference, and its cleaned copy preserves the prior request to remove personal author details. The project is not represented as independently created from scratch. Source assets and external technical references are documented in `docs/REFERENCES.md`. The original authors/licenses of the supplied photographs were not established by the ZIP; no new ownership claim is made for them. Third-party package licenses remain with their respective packages.
