# davebanguilan.dev

Dave Banguilan's personal website, built with [Astro](https://astro.build) and hosted on Netlify.

## Develop

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev      # local site at http://localhost:4321
npm run build    # type check, then build to dist/
npm run preview  # serve the built site
```

## Edit content

- `src/site.ts`: name, title, description, contact links
- `src/data/jobs.ts`: work history
- `src/data/projects.ts`: projects, including the elifive.fyi waitlist link
- `src/data/stops.ts`: the buttons and notes under the dot board
- `src/scripts/drawings.ts`: the pictures the dot board draws

## Deploy

Netlify builds the site using `netlify.toml`, which overrides the build settings saved in the Netlify dashboard. The production branch and branch previews are set in the dashboard, under Developer settings.

This repository is public, so don't commit private contact details or resume files.
