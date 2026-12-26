# Virtual Exhibitions: The Met Collection

Themed virtual exhibitions built with Next.js, TypeScript and the public [Collection API](https://metmuseum.github.io/) of The Metropolitan Museum of Art.

Museum APIs return individual records. An exhibition needs a theme, a selection and context. This project joins the two: works are chosen around a subject, and each image stays next to its object record.

## Features

- **Gallery:** six paintings picked at random from the Met collection on each visit
- **Heavenly Heralds:** the Annunciation in Renaissance and Medieval art
- **Capital Letters:** decorated initials in manuscripts and book pages
- **Object record:** artist, date, place, medium, dimensions, collection and public domain status
- **Image zoom** on desktop and an expanded view on mobile

## Technologies

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Axios, React Slick, Jest and React Testing Library.

## How it works

- `src/app/hooks/useArtworkById.ts` loads the works selected for an exhibition, removes repeated IDs and skips records without an image.
- `src/app/hooks/useArtworkByHighlight.ts` picks random records from a search until it has six with images.
- Exhibitions sort works by the first four-digit year in the date field. The API returns dates as free text, such as "ca. 1465–70", so a date like "15th century" is placed first.
- Components follow atomic design: atoms, molecules, organisms and templates.

## Run it locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. No API key is needed.

```bash
npm test       # component tests
npm run build  # production build
```

## Possible next steps

- Parse centuries and date ranges so that sorting is accurate
- Load records on the server and cache them, to make fewer API requests
- Test the data hooks, including failed requests

## Credits

Images and data come from The Metropolitan Museum of Art. Check the public domain status of each work before reusing its image. This is a personal project, not affiliated with the museum.

Made by [Raquel De Biase](https://github.com/raqueldebiase).
