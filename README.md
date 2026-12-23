# Muhammad El-Sayeh · Portfolio

This is a static GitHub Pages site. The checked-in HTML contains every section and case study. JavaScript only manages the mobile menu.

## Update the site

1. Edit public copy in `_src/content.py`. Keep projects in the order referenced by the impact links in `_src/build.py`. Use the same tuple structure as existing entries. Empty patent and certification lists are hidden until verified entries are added.
2. Edit layout, links and metadata in `_src/build.py`. The badge lives in `_src/badge.html` and uses `toptal.svg`. Keep its profile URL in sync with the generator. Edit typography, layout and print rules in `style.css`.
3. Run `python -B _src/build.py` with Python 3.10 or later from the repository root. This overwrites `index.html`. No third-party packages are required. If the illustration changes, regenerate it with `python -B _src/field.py`.
4. Run `python -m http.server 8000 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:8000/).
5. After content changes, print the local page to PDF in Chrome using A4, default margins, 100% scaling and no browser headers or footers. Check pagination, links and contact details. Save as `Muhammad_El_Sayeh_CV.pdf`. The print view is a condensed CV.
6. Update `share.png` after hero changes. Capture a 1200 × 630 PNG of the hero with the navigation and actions hidden. Check social metadata, canonical URL, robots and sitemap if the host changes.

## Review before publishing

### Signal Keeper

The card and hero both link to `game.html`. The game uses local browser APIs. Edit chapters, objectives, combat and input in `game.js`, canvas artwork in `world.js` and layout in `game.css`. No game build or asset download is needed.

Select any mission or play the four chapters in sequence. Move with WASD, arrows or a pointer drag. Weapons fire automatically. Use Space or the Pulse button to clear nearby threats and incoming shots. Escape or P pauses and resumes. Sound starts muted. Mission checkmarks last only for the current page session.

### Portfolio introduction

The intro uses a native dialog, CSS 3D transforms and a canvas in `motion.js` and `motion.css`. Open the root URL without a fragment to see the splash. Escape and Skip intro enter the site. Section links and reduced motion bypass the intro. View 3D card reopens it from the hero. Keep `MuSA_P.jpg` and `serpents.svg` alongside the HTML. If the domain changes, regenerate `portfolio-qr.png` with a four-module quiet zone, update the card text and accessible label, and decode a mobile screenshot to verify the new URL.

- Check 320, 375, 768, 1024, 1440 and 1920 pixel widths. Test Tab, Enter, Escape, mobile menu, all anchors, disclosures, PDF download, mail and profile links. Test with scripting disabled and reduced motion enabled.
- Review the print copy and run Lighthouse on the local HTTP site. Keep audit files, client records, evidence and drafts outside the repository. Even generator files must contain only public information.
- Keep claims consistent across the site and CV. Distinguish research, proposals and delivered work. Verify dates, metrics and credential status before adding them.
- Review `git diff --check` and `git status`. Include the generated page and assets when publishing an approved revision. The repository root is the site root. No build workflow, credentials or runtime server is required.
