# Phase 1 requirement coverage

**Course:** CSCI426 - Advanced Web Programming  
**Project:** TastyBites restaurant ordering frontend  
**Source brief:** `CSCI426_Project_Phase1_Fall2025-2026.doc.pdf`, pages 1-2

This project follows the restaurant theme in the brief: menu display, cart, and order tracking. Its scope is the React frontend. Order tracking is a local demonstration; it does not receive updates from a restaurant.

## Required implementation

| Requirement | TastyBites coverage | Evidence to review |
| --- | --- | --- |
| ReactJS frontend | Components, routes, and shared cart/order state | Application source and package configuration |
| At least five pages | Home, About, Features, Contact, and Menu | Main navigation and the five routes |
| One dynamic page | Menu items rendered from data, editable cart, calculated total, and demo order tracking | Menu page and shared state |
| Responsive UI | Layouts and navigation adapted for desktop and mobile | Final desktop/mobile screenshots and browser checks |
| Restaurant ordering theme | Browse food, manage quantities, place a demo order, and follow its local status | Complete menu-to-order interaction |
| README | Project description, setup steps, and UI screenshots | Root `README.md` |
| Project report PDF | Title page, abstract, system design, technologies, and key code excerpts | Included project report |
| Git version control | Actual publication and documentation commits retained in the repository | [GitHub commit history](https://github.com/12330950-tech/tastybites-phase1/commits/main/) |
| GitHub source repository | Source, assets, and documentation published | [TastyBites repository](https://github.com/12330950-tech/tastybites-phase1) |
| Frontend hosting | GitHub Pages deployment succeeded and live behavior was checked | [Live website](https://12330950-tech.github.io/tastybites-phase1/) and [successful workflow](https://github.com/12330950-tech/tastybites-phase1/actions/runs/48446094695) |

The production build and automated tests passed. The deployment workflow completed successfully, and all five live pages plus the demo order flow were verified. `VALIDATION.md` records the local and live checks separately.

## Submission status

| Item | Current status | Completion action |
| --- | --- | --- |
| GitHub source repository URL | Published and accessible | Use [the repository link](https://github.com/12330950-tech/tastybites-phase1) in the course submission |
| Live hosted frontend URL | Deployed and verified | Use [the live website link](https://12330950-tech.github.io/tastybites-phase1/) for review |
| Contribution statement | Hadi and Darwish listed; actual contribution details awaiting confirmation | Confirm the work in `docs/CONTRIBUTIONS.md` |
| Classroom submission | Not submitted | Submit the final PDF and GitHub link through Google Classroom |

The [successful deployment run](https://github.com/12330950-tech/tastybites-phase1/actions/runs/48446094695) and verified public website provide the hosting evidence. Actual member contributions and Classroom submission remain to be completed. The assignment permits an individual project or a group of no more than two students.

## Deliberate Phase 1 boundaries

The project uses browser state and local storage for the demonstration. It does not include a database, server, authentication, online payments, staff dashboard, or live delivery integration. The Contact page must describe its local demonstration behavior accurately and must not claim that an email was delivered.

## Evaluation weights

| Component | Marks |
| --- | ---: |
| UI/UX: layout, responsiveness, creativity | 60 |
| Code quality: readability, documentation, version control | 20 |
| GitHub deployment | 10 |
| Report and presentation | 10 |
