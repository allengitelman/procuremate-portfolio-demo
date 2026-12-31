# ProcureMate | AI inventory management

**Allen Gitelman — Cofounder & CEO (2025–2026)**

ProcureMate used computer vision to help businesses track what was added to or removed from shelves without requiring staff to record every movement by hand.

## The product

**[Try the interactive demo](https://allengitelman.github.io/procuremate-portfolio-demo/)**

This browser demo runs selected components and inventory logic from the original application. Explore the original camera dashboard, confirm a replayed detection, adjust quantities, compare sample supplier offers, create a simulated order, receive it into inventory, and inspect the activity ledger. Sample prices, suppliers, orders and seeded history are clearly labeled. Changes persist locally in your browser. It uses sample inventory and recorded detection events, not live camera inference, production AI services, or real purchasing.

[Original desktop releases for macOS and Windows](https://github.com/ProcureMateLLC/procuremate-releases/releases)

The hosted service is currently paused. The historical releases are preserved as evidence of the original product.

## My contribution

I led customer discovery, product direction, sales, and onboarding. I personally spoke with over 250 doctors and dentists to understand how stockouts, overordering, and manual counting affected their businesses. I worked with our CTO on the inventory workflow and with our CIO to evaluate computer vision models. Our engineering team built the software; I recorded test footage, tried pose estimation and palm detection models, and reported missed events and incorrectly identified items. That feedback helped improve how the system cropped footage before identifying items.

In a controlled October 12 test, a single item was removed and returned. Inventory changed from 1 to 0 to 1, with one ledger entry per movement. The test demonstrated the review-to-inventory workflow for one SKU, not accuracy or reliability at production scale.

We secured and onboarded our first paying customer.

## Scope

The demo is a compiled browser-only build; the private production repository, server source, internal notes, customer records, and credentials remain private.

