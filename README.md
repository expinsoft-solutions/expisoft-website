# ExpinSoft Website

The marketing website for **ExpinSoft LLC** — company overview, services,
portfolio, blog, and contact/estimate flows.

## What it does

- Presents company services, portfolio case studies, and blog content
- Lets visitors request a project estimate and contact the team
  (`app/estimator`, `app/contact`, `app/actions/send-email.ts`)
- Serves blog posts from Markdown content (`content/blog/`)

## Tech stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS**
- Deployed automatically via **GitHub Actions** to Namecheap cPanel hosting
  (`.github/workflows/deploy.yml`)

## Getting started

```bash
npm install
cp .env.example .env   # fill in email/service credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it locally.

## Accessibility

Built with accessibility best practices in mind, targeting WCAG 2.1 AA.

## CI/CD

Pushes are built and deployed automatically via the GitHub Actions workflow
in [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

## License

MIT — see [LICENSE](./LICENSE).
