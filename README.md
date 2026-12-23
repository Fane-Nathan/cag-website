# CAG website and Research Assistant docs

One repository, two parts, one deployment:

- **The site**, at [cag-portfolio.vercel.app](https://cag-portfolio.vercel.app/): explains [CAG-Project](https://github.com/Fane-Nathan/CAG-Project), searches arXiv, and has a sandbox for a CAG server running on your own computer. Built with React and Vite.
- **The docs**, at [cag-portfolio.vercel.app/docs](https://cag-portfolio.vercel.app/docs/): the guide to [Research-Assistant](https://github.com/Fane-Nathan/Research-Assistant). Built with Docusaurus, in `docs/`.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev          # the site
npm --prefix docs install
npm --prefix docs start   # the docs
```

The arXiv search is a Vercel function in `api/`, so `npm run dev` doesn't serve it. Use `npx vercel dev` to try it on your computer.

The sandbox needs [CAG-Project](https://github.com/Fane-Nathan/CAG-Project) running at `http://localhost:8000`. If yours has another address, copy `.env.example` to `.env` and change it there.

## Check and build

```bash
npm run lint
npm test
npm run build:all    # both parts, into dist/
```

Vercel runs `build:all` and publishes every push to `main`.
