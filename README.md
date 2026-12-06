# OmniSport UI Atlas

A standalone visual-reference workspace for reviewing the OmniSport application one page at a time. It collects all 13 accepted design references, adds seven generated concepts for screens that were missing, and maps the full route and role inventory to the page content and existing functions.

## Preview locally

From this folder run:

```powershell
python -m http.server 4173
```

Open <http://127.0.0.1:4173/>. The page gallery filters by role, searches page/function names and opens a large reference view with route details. It is a static design atlas; it does not connect to the application API or persist booking data.

## Publish

This repository includes a GitHub Pages workflow at `.github/workflows/pages.yml`. After the repository is pushed to GitHub, enable **Settings → Pages → Build and deployment → GitHub Actions**. Each push to `main` deploys the static atlas.

## Contents

- `index.html` and `site/`: responsive page library and screen details dialog.
- `assets/reference/`: 13 supplied OmniSport design references, copied unchanged.
- `assets/generated/`: seven new screen concepts generated specifically for missing views.
- `SCREEN_MAP.md`: role/page/route/function inventory for product implementation.
- `assets/mark.svg`: one shared temporary OmniSport mark.

## Design guardrails

- Treat screens as interface references, not product truth. Build live content and controls in application code.
- Use one OmniSport logo and the shared evergreen, navy and lime palette.
- Keep complex administration data-driven; do not add a fictional venue map or facilities.
- Coaches work with assigned teams and reserve future sessions. Do not add rosters, player invitations or competition management.
- Reception books a guest by name and phone; linking an account is optional and happens later on request.
- Payments remain labelled simulations. There is no email verification or email-based password recovery.
- Honor reduced motion and make the page usable at mobile widths.

## Image generation

The seven generated concepts are for **Create account**, **Client home**, **Phone/walk-in booking**, **Coaches & teams (admin)**, **Platform complex management**, **My account**, and **Reservation confirmation**. They were generated with the built-in image generation tool using the approved OmniSport references for style. Text inside generated images is illustrative; the HTML app must use real copy, controls and data.
