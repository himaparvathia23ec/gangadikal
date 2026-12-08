# Chikkamagaluru — GANGADIKAL

A responsive photo journal recreated from the shared Canva website design. The trip photos and video poster frames are bundled from the public Canva preview under `assets/canva/`, so the page does not rely on expiring Canva media links or unrelated stock photography.

## Run locally

From the repository root, start a static server:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Use the page controls at the bottom to switch between the two separate Canva pages; each includes playable trip videos with native controls. The collage adapts to mobile screens, and photos can be opened in an accessible lightbox.

The sans-serif text uses Canva Sans from Canva's public font CDN; the serif headings use the closest locally available serif fallback because the public preview does not expose the selected font family names.
