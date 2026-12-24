# Running Safe Hire

This React and Vite frontend contains the Safe Hire recruitment landing page and job listings.

Use Node.js 22 and pnpm 10.34.3:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm exec tsc --noEmit` to check TypeScript and `pnpm build` to produce `dist/`. Figma Make uses the executable lifecycle scripts in `.figma/make/` to install the app and run the preview.
