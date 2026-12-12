# humnanbgstudio.github.io

Official site for **Top Goal**, served by GitHub Pages at https://humnanbgstudio.github.io

Everything lives in `index.html` (styles, script, and KR/EN text in the `I18N` object).

- Notices: add an item at the top of `NOTICES` in the `<script>` (date + `ko`/`en` title and text)
- Download links (per OS and language, under `downloads`) / trailer / version / file sizes: edit `CONFIG` at the top of the `<script>` in `index.html`
- Screenshots: `assets/shots/<name>_en.jpg` and `<name>_ko.jpg` (Korean shots have Korean signs). The page picks the current language, falls back to English, and hides a figure if neither exists. Made in the game project: Unity menu `Topgol/홈페이지 사진 찍기 (영어·한국어)` → `sh Tools/Homepage/export.sh`
- Share preview image: `assets/og-image.jpg` (1200×630, referenced by absolute URL in the meta tags) · favicon: `assets/favicon.svg`
- English text is also written directly into the HTML (for search engines and link previews); keep it in sync with the `en` entries in `I18N`

Preview locally: `python3 -m http.server` then open http://localhost:8000
