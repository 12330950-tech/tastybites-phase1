# Validation of the Phase 1 frontend

The following checks cover both the local production build and the published GitHub Pages site. Local layout checks used headless Chromium with desktop/mobile viewport emulation. The published site was then checked in a browser. These results do not claim testing on physical phones.

## Build and logic

- `npm run build`: passed.
- `npm test`: 10 tests passed, 0 failures.
- Integer-cent example: two Classic Burgers at $8.99 plus one Fresh Lemonade at $2.99 totals **$20.97**.
- Core tests cover cart changes, quantity limits, empty checkout, order snapshots, all four tracking stages, refresh data, malformed stored data and invalid stored prices/statuses.

## Local production browser checks

| Check | Result |
| --- | --- |
| All five pages at widths 320, 390, 768, 1024 and 1440 pixels | Passed; no horizontal overflow. |
| Supplied images on all five pages | Loaded successfully. |
| Menu category filters, search and empty search recovery | Passed. |
| Add, increase, decrease, remove and clear cart | Passed. |
| Empty checkout disabled | Passed. |
| Correct displayed totals and cart persistence after refresh | Passed. |
| Order placement clears cart and creates receipt | Passed. |
| Confirmed > Preparing > On the way > Delivered | Passed; final stage cannot advance. |
| Order state persists after refresh | Passed. |
| Mobile menu opens/closes and link selection closes it | Passed. |
| Mobile cart jump focuses its heading and checkout works | Passed. |
| Contact validation, local preview and editing | Passed. |
| Contact input disappears after refresh | Passed. |
| Unknown route and return-home link | Passed. |
| Malformed stored session | Recovers without a crash. |
| Browser storage blocked | Shows a notice and remains usable in memory. |
| Browser console errors, uncaught exceptions, failed asset responses | None observed. |

Screenshots in `screenshots/` were captured from this application, not from a design mockup or the earlier reference site. The narrow layouts were also visually reviewed.

## Published site verification

| Evidence | Verified result |
| --- | --- |
| [GitHub repository](https://github.com/12330950-tech/tastybites-phase1) | Source, assets, report, and documentation are published. |
| [GitHub Pages website](https://12330950-tech.github.io/tastybites-phase1/) | Public frontend loaded successfully. |
| [First deployment workflow](https://github.com/12330950-tech/tastybites-phase1/actions/runs/48446094695) | Succeeded in 29 seconds; included `npm ci`, `npm test`, `npm run build`, and deployment. |
| Verified source revision | `d6f7c53`, the revision used for the initial successful publication and live checks. |

| Live-site check | Observed result |
| --- | --- |
| Home, About, Features, Contact, and Menu navigation | All five pages opened with the correct titles. |
| Images on the published pages | No broken images observed. |
| Fresh cart with two Classic Burgers and one Fresh Lemonade | Displayed the expected total of **$20.97**. |
| Cart refresh | Items, quantities, and total persisted. |
| Place demo order | Created the order and emptied the cart. |
| Confirmed > Preparing > On the way > Delivered | All four stages worked; no further advance control is shown at Delivered. |
| Order refresh | The completed order and its Delivered status persisted. |

The repository records its genuine file-upload and documentation commits. These live checks supplement the broader local checks above; they do not imply that every local edge case was repeated on the hosted site.

## Remaining course tasks

The actual contribution details for Hadi and Darwish still require their confirmation. Google Classroom submission has not been performed. Repository publication and frontend hosting are complete.
