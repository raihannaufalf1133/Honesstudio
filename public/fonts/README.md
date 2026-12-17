# Honesstudio Fonts

- **Inter Variable (`Inter-VariableFont_opsz,wght.ttf`)** & **Inter Italic (`Inter-Italic-VariableFont_opsz,wght.ttf`)** are bundled in `src/app/fonts/` and loaded via `next/font/local`.
- **Sloop Script Bold Two Regular** is a commercial typeface by Richard Lipton / Font Bureau.
  - The stylesheet automatically prioritizes a locally installed `Sloop Script Bold Two` font on your computer via `local('Sloop Script Bold Two')`, and gracefully falls back to **Pinyon Script** (the closest Google Fonts copperplate calligraphy match) until a licensed webfont file is placed here.
  - If you own a licensed webfont copy of **Sloop Script Bold Two Regular**, place `SloopScriptBoldTwo-Regular.woff2` (or `.ttf` / `.otf`) inside this `public/fonts/` folder and uncomment the `url(...)` lines in `src/app/globals.css`.
