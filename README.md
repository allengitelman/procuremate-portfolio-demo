# ProcureMate | AI inventory management

**Allen Gitelman — Cofounder & CEO (2025–2026)**

ProcureMate used computer vision to help businesses track what was added to or removed from shelves without requiring staff to record every movement by hand.

## The product

[Original desktop releases for macOS and Windows](https://github.com/ProcureMateLLC/procuremate-releases/releases)

These are screenshots of the actual application from October 2026 quality-assurance builds. The screenshots use test accounts and synthetic shelf footage, not customer data. The live service is currently paused, so the screenshots and historical releases are evidence of what we built, not a promise that the hosted service is still available.

### Monitoring and review

The home screen shows camera status, monitoring interruptions, and proposed inventory changes. Staff can open a camera view and see an event flagged for review.

| Camera overview | Full camera view |
| --- | --- |
| ![Actual camera overview](actual-home-camera-grid.png) | ![Actual camera detail with a pending review](actual-camera-detail.png) |

### Desktop and mobile interface

| Login | Mobile home |
| --- | --- |
| ![Actual ProcureMate login](actual-login.png) | ![Actual mobile home](actual-mobile-home.png) |

## My contribution

I led customer discovery, product direction, sales, and onboarding. I personally spoke with over 250 doctors and dentists to understand how stockouts, overordering, and manual counting affected their businesses. I worked with our CTO on the inventory workflow and with our CIO to evaluate computer vision models. Our engineering team built the software; I recorded test footage, tried pose estimation and palm detection models, and reported missed events and incorrectly identified items. That feedback helped improve how the system cropped footage before identifying items.

In a controlled October 12 test, a single item was removed and returned. Inventory changed from 1 to 0 to 1, with one ledger entry per movement. The test demonstrated the review-to-inventory workflow for one SKU, not accuracy or reliability at production scale.

We secured and onboarded our first paying customer.

## Scope

This portfolio contains product screenshots and a case study. The company's original source code, internal notes, customer records, and credentials are not included.
