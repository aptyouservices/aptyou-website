# AptYou Services Private Limited

[The AptYou corporate website](https://www.aptyou.one/) presents our work in basic literacy. [AptyRead](https://www.aptyread.ai/) focuses on English reading and [AptyMalayalam](https://aptymalayalam.com/) on Malayalam reading and writing.

## Local preview and publishing

Open [index.html](index.html) in a browser, or run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and visit [the local preview](http://127.0.0.1:8000/).

The website has no build step. Deploy the seven HTML files, `styles.css`, `site.js`, `assets/`, `robots.txt` and `sitemap.xml` to the web root. See [the deployment guide](DEPLOYMENT_GUIDE.md) for the existing hosting workflow. Keep the canonical and sitemap URLs consistent if the production domain changes.

## Pages

- [Home](index.html) features a manual slideshow and links to the product websites.
- [Products](products.html) shows AptyRead screens and an interactive Malayalam word example. Use `#aptyread` and `#aptymalayalam` for direct links.
- [About](about.html) explains the company and our approach to literacy. [Our story](our-story.html) covers our history.
- [Contact](contact.html) links directly to support@aptyou.one. The homepage footer lists the registered office, CIN, office telephone and designated contact.
- [Privacy](privacy.html) and [terms](terms.html) cover the corporate website.

When changing navigation or footer links, update all seven pages. Layout and responsive styles live in `styles.css`. The menu, manual slideshow and word activity are enhanced by `site.js`.

## Brand and images

The [brand files](assets/brand/) include SVGs with outlined lettering and transparent PNGs. Use `aptyou-services` with the full name, `aptyou` for a smaller wordmark, and `mark` for the symbol. The white versions are intended for dark backgrounds.

The local [Manrope](assets/fonts/OFL.txt) and [Noto Sans Malayalam](assets/fonts/OFL-Malayalam.txt) fonts use the SIL Open Font License. The blue Apty mascot and reading screens are from AptyRead. The tortoise and elephant artwork are from AptyMalayalam. [Photography notes and prompts](PHOTOGRAPHY.md) identify the generated illustrations of family learning.

© 2026 AptYou Services Private Limited
