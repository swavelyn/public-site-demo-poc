# FRM Site Demo

Standalone proof of concept for a marketing-safe FRM mini demo.

## What this is

- A repo-ready React/Vite app that borrows the case-triage interaction pattern from the FRM prototype.
- Intentionally decoupled from the `demo-hub` monorepo runtime.
- Safe to move into its own repository without bringing over shared packages, providers, routing, or app-level storage.

## What it keeps from FRM

- Queue-based case review
- Priority and status framing
- A single selected-case detail experience
- Access-focused language for payer, prescriber, and next-step coordination

## What it leaves behind

- React Router
- TanStack Query providers
- `@demo-hub/*` package imports
- Local storage workspace/config logic
- Full internal prototype navigation and settings

## Local development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Moving this to a separate repo

1. Copy this folder into a new repository.
2. Run `npm install`.
3. Deploy as a static site, or bundle the built assets into a website integration flow.

## HubSpot-friendly options

- Host this app separately and embed it with an iframe.
- Or build it and adapt the rendered experience into a HubSpot custom module shell.

For a first website proof of concept, the hosted-static-site route is the lowest-friction path.
