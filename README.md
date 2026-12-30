# ProcureMate — inventory workflow portfolio demo

**Allen Gitelman · Cofounder & CEO, product discovery and AI operations (2025–2026)**

This is a standalone, independently written portfolio demonstration inspired by a real workflow we developed at ProcureMate. It is **not** the production product, its source code, a trained model, or a live customer system. All inventory, timestamps and example detections in the interactive demo are fictional. No accounts, APIs, network requests or credentials are required.

## The problem

I spoke with more than 250 doctors and dentists about how practices managed inventory. We wanted to reduce manual counting and supply management without asking clinical staff to record every shelf movement. Our team secured and onboarded its first paying customer for the inventory product.

## My contribution

I owned customer discovery, product direction, and the feedback loop between users and engineering. I worked with our CTO on the inventory workflow and with our CIO on evaluating computer vision approaches, including pose estimation and palm detection. Engineering built the models and system; I captured test footage, tried the workflow, reported missed events and misidentified items, and helped refine requirements. The feedback led us to introduce cropping so the recognition step examined the relevant region. We tested human review of proposed inventory changes.

## Try the demo

Open `index.html` in a browser, or serve this directory with `python3 -m http.server 8000` and open `http://localhost:8000`.

1. Pick a synthetic shelf event: a removal, a return, or an ambiguous detection.
2. Review the simulated item and count proposal, and correct or reject it if needed.
3. Observe the inventory and audit ledger. Replaying a processed event cannot change stock a second time.
4. Reset to the original synthetic inventory at any time.

The demo models a product design decision: uncertain AI output should not silently alter operational records. It intentionally uses deterministic, illustrative predictions, not real image inference.

## What this demonstrates

- Translating real-world user workflows into product requirements.
- Establishing test cases for missed events, wrong items and duplicate events.
- Designing a review loop where users can correct or reject suggested inventory changes.
- Distinguishing a controlled example from evidence of production performance. No real-world accuracy, uptime, customer metrics or savings are represented by this demo.

## Running the checks

`node --test model.test.js`

## Publication boundary

This repository contains only original portfolio demonstration code and a description of my contribution. It does not contain ProcureMate's production source, commit history, customer records, footage, proprietary model implementation, internal notes, API keys or configuration. The original company repository stays private. No license to the company's IP is granted or implied.
