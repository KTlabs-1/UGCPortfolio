# Jinad — UGC portfolio

A single-page portfolio built with React + Vite.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev      # opens a local preview at http://localhost:5173
npm run build    # makes the final site in /dist
```

## Update the content

Everything you'd want to change lives in **`src/content.js`**:

- **Videos**: add a TikTok/Instagram link as `url`, or put an `.mp4` in `public/videos/` and set `src: "/videos/your-file.mp4"`. Add a `cover` image for a thumbnail.
- **Photos**: put images in `public/images/` and set `src: "/images/your-photo.jpg"`.
- **Rates, brands, testimonials**: replace the placeholders with real ones.
- When everything is real, set `showPlaceholderNotes = false` to hide the "placeholder" notes.

Styles are in `src/styles.css` (colours are at the top as CSS variables).

## Put it online (free)

- **Netlify**: run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.
- **Vercel**: push this folder to GitHub, then import the repo at https://vercel.com/new (it detects Vite automatically).
