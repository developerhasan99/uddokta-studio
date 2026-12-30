# uddokta.co

Marketing site for Uddokta Commerce (উদ্যোক্তা কমার্স), the Bangla-first commerce platform for online sellers in Bangladesh. Astro + Tailwind, fully static, deployed to Railway on every push to `main` and rebuilt there each day (`deploy/start.sh`).

```sh
yarn install
yarn dev      # http://localhost:4321
yarn build    # ./dist
```

- Colours and button styles copy the dashboard's tokens (`uddokta-app/apps/dashboard/src/styles/tokens.css`) into `src/styles/global.css`. Keep them in sync.
- App links and contact details live in `src/site.ts`.
- Tutorials (`/tutorials/`, `/en/tutorials/`) come from the dashboard's Support › Tutorials: after a guide, video link or thumbnail changes in `uddokta-app` (or `uddokta-video/tutorials/thumbs`), run `node scripts/sync-tutorials.mjs`, build and commit. Never edit `src/tutorials.json`, `src/tutorials/` or `src/assets/tutorials/` by hand.
- Figures in the product drawings are sample data and are labelled as such.
