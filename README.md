# Hyperalis Labs website

The static website for [Hyperalis Labs](https://hyperalis.com), featuring
[HyperSR](https://hypersr.com/demo/) and our custom Earth observation AI services.

## Local preview

No build step or dependencies are required. From the repository root:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open <http://127.0.0.1:8765>.

## Structure

- `index.html`: HyperSR product introduction, demo and pricing links, services and contact.
- `contact.html`: Email and the consent-based HubSpot booking calendar.
- `legal.html`: Legal and privacy information.
- `css/site.css`: Shared responsive styles.
- `js/site.js`: Progressive enhancement for mobile navigation.
- `js/contact.js`: Calendar consent and loading.
- `images/`: Locally served brand and product assets.
- `CNAME`: Existing custom domain, `hyperalis.com`.

Keep shared navigation and footer links consistent across the three HTML pages.
The site uses relative asset paths and can be served directly by the existing
static hosting setup.

## HyperSR imagery

The homepage comparison uses the same central 250 × 250 pixel crop from two
2,000 × 2,000 pixel images, saved as lossless WebP. The crop covers 625 × 625 m
in Flevoland, Netherlands, from the 14 May 2024 Sentinel-2 scene. Both images
retain the product demo's shared colour stretch; no sharpening or colour
adjustments are applied.

Source images:

- [Sentinel-2 input](https://hypersr.com/imagery/global-s2/flevoland-fields/rgb-observed-af03e842645f.webp)
- [HyperSR 4× reconstruction](https://hypersr.com/imagery/global-s2/flevoland-fields/rgb-output-5de0e7d3cb5e.webp)

Contains modified Copernicus Sentinel data (2024). The HyperSR output is an AI
reconstruction on a 2.5 m grid, not a native 2.5 m observation. Product details
and current pricing live on [hypersr.com](https://hypersr.com/).
