# humnanbgstudio.github.io

Official site for **Top Goal**, served by GitHub Pages at https://humnanbgstudio.github.io

Everything lives in `index.html` (styles, script, and KR/EN text in the `I18N` object).

- Download links / trailer / version / file sizes: edit `CONFIG` at the top of the `<script>` in `index.html`
- Screenshots: `assets/screenshot-1.jpg` … (16:9); add a `<figure class="shot">` per image in the gallery section
- Share preview image: `assets/og-image.jpg` (1200×630, referenced by absolute URL in the meta tags) · favicon: `assets/favicon.svg`
- English text is also written directly into the HTML (for search engines and link previews); keep it in sync with the `en` entries in `I18N`

Preview locally: `python3 -m http.server` then open http://localhost:8000
