# RageMatter Labs site (v4)

Static site. Upload everything in this folder to the repo root (keep your existing Google Search Console verification `google*.html` file there too).

## Routes (real URLs)
/ , /projects/ , /projects/cruising-the-sea/ , /members/ — each is its own index.html with route-specific title, description, canonical, Open Graph and Twitter tags, and readable HTML content before JavaScript runs. Unknown URLs get 404.html (real 404 status on Render static sites). Old #hash links are redirected to the real URLs by a small inline script.

## Things you must fill in (nothing invented)
- Roblox URL: data.js -> projects[0].roblox. Until set, the button says "JOIN PLAYTEST UPDATES" and goes to Discord.
- Screenshots: data.js -> projects[0].shots = [{src:'/assets/shots/1.jpg', alt:'Describe the image'}]
- GA4: analytics.js -> GA_ID = 'G-XXXXXXXXXX'. Events: discord_click, project_cta_click, recruitment_cta_click, navigate, motion_toggle.
- The static HTML (first paint / no-JS) is generated from the same copy; if you change copy in data.js, update the matching text in the four index.html files too.

## Motion
Reduced motion = OS "reduce motion" setting, or the MOTION toggle set to OFF. If the OS asks for reduced motion and a visitor presses MOTION to turn it ON, that explicit choice is respected. Intro plays once per 7 days per browser; add ?intro to the URL to replay it.

## Checks
python3 check.py   (validates local files, links, JSON-LD, sitemap)
