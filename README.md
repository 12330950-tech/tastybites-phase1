# TastyBites - CSCI426 Phase 1

**Group members:**

| Name | Student ID |
| --- | --- |
| Hadi Abdullrahim | 12330950 |
| Darwish Al Fil | 12131203 |

## Project description

TastyBites is a responsive React frontend for a restaurant ordering website. It has five pages: **Home, About, Features, Contact, and Menu**. Menu is the dynamic page: users browse six dishes, add or remove items, adjust quantities, and view the cart total.

Users can place a demo order and manually advance its status through **Confirmed, Preparing, On the way, and Delivered**. This is a frontend demonstration; it does not collect payments or send real orders.

## Project links

- [Live website](https://12330950-tech.github.io/tastybites-phase1/)
- [GitHub repository](https://github.com/12330950-tech/tastybites-phase1)
- [Project report PDF](docs/TastyBites_Phase1_Report.pdf)
- [Group contribution statement](docs/CONTRIBUTIONS.md)

## Setup

Install **Node.js 24** and npm, then run:

```bash
git clone https://github.com/12330950-tech/tastybites-phase1.git
cd tastybites-phase1
npm ci
npm run dev
```

If you already have the source folder, open a terminal in the folder containing `package.json` and start with `npm ci`. Open the local URL printed by Vite, normally `http://localhost:5173`. Press `Ctrl+C` to stop the server.

To build and preview the production website:

```bash
npm run build
npm run preview
```

The build is saved in `dist/`. Open the preview URL printed in the terminal, normally `http://localhost:4173`.

## UI screenshots

### Home

![TastyBites Home page](docs/screenshots/home-desktop.jpg)

### Menu and cart

![TastyBites Menu page and cart](docs/screenshots/menu-desktop.jpg)

## Source acknowledgment

The design, menu, prices, and images were adapted from the provided **TastyBites.zip** project.
