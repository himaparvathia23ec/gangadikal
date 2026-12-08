# Chikkamagaluru — GANGADIKAL

A continuous, desktop-only photo-and-video journal based on the shared Canva website preview. The original trip photos and six playable video clips are bundled in `assets/canva/`.

## Run locally

From the repository root, start a static server:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000` and scroll through the journal from the cover to the final video. Select a photo to open it in the lightbox. The page keeps the desktop composition at all screen sizes and has no separate mobile layout. It uses Canva Sans and Bodoni Moda from their public font CDNs, with local system-font fallbacks.
