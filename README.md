# Hi-Story landing site

The public site for [Hi-Story](https://github.com/toyosee/hi-story): what it is, what is planned, and how to take part, while the app itself is being finished for later in 2027.

It stands alone. There is no backend, database, form, cookie or tracker, and nothing here calls the app.

| Page           | What it is                                                                                                  |
| -------------- | ----------------------------------------------------------------------------------------------------------- |
| `/`            | Features, screens, quotations from the source books, earning, roles, the Meet Hi-Story download and the FAQ |
| `/coming-soon` | Where every **Join Hi-Story** button goes: Toyse, a talking drum you can play and a short scripted chat     |
| `404`          | Page not found                                                                                              |

## Run it

Needs Node.js 22 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # links, sources, no emojis, no inline styles
npm run build     # finished site in dist/
npm run preview   # look at the finished site
```

## Put it on Netlify (free plan)

1. In Netlify, choose **Add new project > Import an existing project** and pick this repository.
2. Leave the build settings alone. They come from `netlify.toml`.
3. Deploy. Link previews, the sitemap and canonical addresses use the site's main address by themselves, so deploy again after you add your own domain.

Each production deploy uses some of the free monthly allowance, so merge changes in batches.

## Changing things

- **Words, FAQ, features, levels:** `src/content.ts`.
- **Toyse's lines:** the top of `src/pages/ComingSoon.tsx`.
- **Guide PDF:** replace `public/guides/Hi-Story-Introduction.pdf` with the newest one from the app repository (`apps/web/public/guides/`).
- **When the app opens:** change `JOIN_URL` in `src/content.ts` to the app's address, update `LAUNCH` and the wording that says "coming", and adjust the test that checks the Join buttons.

Rules carried over from the app: no invented numbers, quotations or reviews; each quotation names its book and page; icons only, no emojis.

## How it stays fast

Each page is turned into finished HTML at build time (`scripts/prerender.mjs`), then React takes over for the interactive parts. The two fonts are served from the site itself, images are WebP, animation is CSS, and the drum sound is made in the browser.

The security policy in `netlify.toml` allows only the site's own files. It blocks inline styles and scripts, so use CSS classes instead of `style={...}`.

## Art

Toyse is the owner's own avatar. `src/assets/toyse-stage.webp` is that picture with its background removed and the tablet replaced by a Hi-Story book.
