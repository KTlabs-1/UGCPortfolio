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

- **Videos**: put a web-friendly `.mp4` (H.264) in `public/videos/` and a thumbnail in `public/videos/posters/`, then add an entry with `src`, `cover` and `wide: true` for landscape clips. iPhone `.MOV` files often won't play in Chrome, so convert them to `.mp4` first (HandBrake's "Fast 720p30" preset works well). A TikTok/Instagram link can go in `url` instead.
- **Photos**: put images in `public/images/gallery/` and set `src: "/images/gallery/your-photo.jpg"`.
- **Rates, brands, testimonials**: replace the placeholders with real ones.
- When everything is real, set `showPlaceholderNotes = false` to hide the "placeholder" notes.

Styles are in `src/styles.css` (colours are at the top as CSS variables).

## Put it online (free)

- **Netlify**: run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.
- **Vercel**: push this folder to GitHub, then import the repo at https://vercel.com/new (it detects Vite automatically).
