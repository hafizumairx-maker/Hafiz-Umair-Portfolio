# Hafiz Umair — Personal Portfolio

Personal portfolio website — Web Development & Cybersecurity.

## About

My personal portfolio. I build modern, responsive, user-friendly websites, with a strong foundation in cybersecurity, ethical hacking, and network security.

## Features

Sections in order: Hero, About, Experience, Education, Skills, Projects, How I Work, Contact.

## v11 fixes

- Mobile menu moved out of the header so the frosted header blur can't hide it; solid menu background, a close button, and a focus trap (Tab cycles inside the menu, Escape/backdrop closes it).
- No-JS safe: hidden reveal states only apply when JS runs (`.js` class on `<html>`); without JS everything is visible, plus a `<noscript>` fallback.
- SEO: canonical + `og:url`, `theme-color`, `twitter:image`, and Person JSON-LD (real facts only). `og:image` stays relative — no absolute image URL could be verified on the share host.
- Contact form: real email-format check, a honeypot field, and a mailto fallback if Formspree doesn't respond.
- Reveal/counter/dot bugs fixed: no more timer force-runs, everything runs through IntersectionObserver; the Experience dot lights only once you actually reach the section.
- Faster: smaller hero video (WebM + 720p/360p MP4), WebP images with 800px variants for project screenshots, particles pause on a hidden tab and cap at 30 on small screens, one scroll listener and one debounced resize handler.
- Tidy code: all 59 inline styles moved into CSS classes, duplicate rules merged, one `prefers-reduced-motion` block, media queries grouped by breakpoint (1180 → 1000 → 900 → 768 → 640 → 620 → 359).
- Responsive: new 768px tablet breakpoint, header CTA hides below 1180px so the nav links get room, counters go single-column below 360px, and the long Cybersecurity group heading now wraps on small screens instead of overflowing.

## v12 effects

- Counting preloader: name, 0–100% count and a thin gold line, gone in about a second. A 2.4s timer and a 2.6s CSS failsafe back it up, so it can never trap the page. It never shows without JS, and under reduced motion it is removed straight away.
- Gold custom cursor (desktop only): a thin gold ring follows the pointer, growing into a small gold disc with a short label — VIEW CODE, VISIT SITE, COPY, SAY HELLO, VIEW CASE — on links and project cards. Touch screens never see it, and the normal pointer stays visible.
- Stacked project cards: the four Web Development cards pile up as you scroll, each sticking a little lower than the last so the one before keeps peeking out.
- Scroll-scrubbed About line: the introduction lights up word by word as you scroll through it, with beautiful, safe and cybersecurity in italic gold. Same words as before, nothing added or removed.
- Gold wipe hover: cyber cards and project card bodies get a gold sheet wiping down behind the text, with the text turning dark so it stays readable. Fine pointers only — touch keeps the original hover states.
- Tilted hero marquee: a slightly tilted gold ticker under the hero with the site's own six service words, looping seamlessly. It stands still under reduced motion.

- Hero with smoke video and particle background
- About section with animated counters
- Experience section — SecureNet Academy showcase card (Founder & Lead Instructor), the most beautiful section of the site: one gold thread flowing through seven points, founder lines as gold diamonds and teaching lines as gold dots; plus a Freelance Web Developer client-project card (wedding invitation website, 2026, live)
- Education & Professional Credentials
- Skills in two columns — Web Development and Cybersecurity — with Programming as the shared foundation
- Projects with image sliders — AutoRaaz, Zain & Maham Wedding, Maid To Clean (educational recreation), and this portfolio itself
- Cybersecurity Projects with proof screenshots from real lab runs
- AI & Automation — Sara, a free personal AI assistant running locally with Ollama (llama3.2:3b), no paid API
- How I Work — four steps, with a gold border beam travelling around each card
- Contact form that sends messages with Formspree (no backend of your own)
- Smooth scrolling throughout: one soft easing (`cubic-bezier(0.22, 1, 0.36, 1)`) on reveals and hovers, smooth anchor scrolling that stops below the fixed header, and a scroll chevron that fades as you scroll. All motion respects `prefers-reduced-motion`.
- Motion: gold border beam travelling around the How I Work cards, staggered hero heading words with a scroll chevron that fades as you scroll, gold scroll progress bar, Education timeline that draws as you scroll, flowing light on the Skills bridge connectors, animated success tick + focus glow on the contact form, and a slow Ken Burns zoom on the active project screenshot. All motion respects `prefers-reduced-motion`.

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Canvas (particle background)

## How to run

No build step, no backend, no install.

1. Download or clone this repo.
2. Open `index.html` in a browser.

That's it.

## Project structure

```
Hafiz-Umair-Portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── hero-smoke.webm
    ├── hero-smoke-small.mp4
    ├── hero-smoke-mobile.mp4
    ├── project-*-800.webp (800px WebP variants)
    ├── favicon.svg
    ├── hero-poster.jpg
    ├── profile.jpg
    ├── project-autoraaz-*.jpg
    ├── project-wedding-*.jpg
    ├── project-maid-*.jpg
    ├── proof-*.jpg
    ├── sara-assistant.jpg
    └── fonts/
```

## Live demo

Live demo: https://muse.ai/s/hafiz-umair-portfolio-xii6xzxqxvxmxhmxqu/LwY4L0bPhsF9VnhE0y1IBakDY5RHWbRlWZHFhj1fzLs

Source code: https://github.com/hafizumairx-maker/hafiz-umair-portfolio

## Hosting notes

- The contact form posts to Formspree, which counts as external storage — that blocks updating the Muse public-share link. The share link still serves the older version; to publish v17, self-host this folder (Netlify, GitHub Pages, or any static host).
- `_headers` (Netlify) and `.htaccess` (Apache) only apply when self-hosted; they do nothing on the Muse share link.
- When self-hosting on your own domain, replace the Muse share address in `sitemap.xml`, `robots.txt`, and the canonical/`og:url`/JSON-LD in `index.html` with your own domain.
- No build step, no CI — this is hand-written static HTML/CSS/JS.

## v13

- AutoRaaz card now has a "View Source Code" button (same gold ghost style as the Wedding and Portfolio cards) linking to https://github.com/hafizumairx-maker/AutoRaaz — the repo is live on GitHub with the full project in its folders. No Live Demo button: AutoRaaz isn't deployed anywhere yet, so no demo link is claimed.
- Smoother feel, same look: scroll reveals now start a little before elements enter the viewport (observer rootMargin 18% below, threshold 0.05) and run a touch quicker (0.72s), counters start earlier too, and the gold cursor follows with a firmer lerp so it never trails the pointer. Still one scroll listener, no new libraries, no new assets, and everything still respects `prefers-reduced-motion`. The preloader is unchanged — about a second, with its 2.4s timer and 2.6s CSS failsafe still in place.

## v14

- Role title is now "Cyber Security Specialist" everywhere — page title, meta description, JSON-LD, hero line, About and footer (replacing the old title in those places).
- AutoRaaz card has a "Live Demo" button to https://auto-raaz.netlify.app (the deployed site), next to "View Source Code".
- Skip link added as the first focusable element: "Skip to content", href="#top", with gold pill styling on focus.
- Every project/lab picture now carries responsive srcset + sizes (22 sources): 800w/1600w pairs, plus two new 800px WebP files — assets/hero-poster-800.webp and assets/proof-sniffing-wireshark-800.webp. profile.webp (640px) and proof-social-set.webp (715px) keep a truthful single-width srcset at their real width.
- Original 4.4 MB hero-smoke.mp4 dropped from this ZIP (its source tag was already removed from the page). The hero still plays from WebM + 720p MP4 + mobile MP4, with the poster as fallback.
- Preloader is quicker: counts 0–100 in about 400ms and steps aside about 60ms later (about 460ms total). The 2.4s JS timer and 2.6s CSS failsafe are still in place, and it never shows without JS.
- React.js added as the last chip on the in-progress Agentic AI card only; no other card's chips changed.
- CSP hardened: no inline-script allowance left in _headers or .htaccess — script-src now allows only the one-line js-detection snippet by its sha256 hash. The noscript fallback style needs no allowance: hidden reveal states are .js-scoped, so without JS the page is visible anyway.
- Sticky stacked project cards switch off on screens up to 900px wide — the cards flow one after another on phones; desktop sticky stacking is unchanged.
- Also folded in from the live page: rAF-batched scroll handling, video and particles pausing off-screen, retina-capped particles, and the gold cursor's VIEW CODE label.

Honest notes:

- og:image + twitter:image stay relative (assets/hero-poster.jpg) — no absolute image URL could be verified to resolve; the share host returns 403 to curl, so no absolute URL was faked.
- canonical / og:url / JSON-LD / sitemap still point at the Muse share URL — the only public URL the site has; no domain invented.
- _headers works only on Netlify, .htaccess only on Apache — both do nothing on the Muse share link or GitHub Pages.

## v15

- Cybersecurity group renamed "Cybersecurity Projects", with a new note: "Hands-on security builds — packet analysis, threat detection, and network forensics in isolated labs".
- Custom Packet Inspector card rewritten: new description ("Python and Scapy in an isolated lab — packet crafting, pcap analysis, ARP spoof and port-scan detection. Authorized lab only."), a real terminal-run screenshot (65-packet lab capture, ARP spoof and port scan detected) with caption, and chips Python / MITM Detection. New files: assets/proof-packet-inspector.webp, assets/proof-packet-inspector.jpg, assets/proof-packet-inspector-800.webp.
- Experience heading is now "Teaching & Building".
- New Experience card below SecureNet: "Freelance Web Developer — Client Project" (Wedding Invitation Website · 2026 · Live) — built and delivered a live wedding invitation website for a real client, with cinematic opening, event schedule, countdown, guestbook with wishes wall, guest tracking (city, country, time) and admin approval on Render + Supabase, deployed on Netlify. The SecureNet card is unchanged.
- New "AI & Automation" project group with one card: "Sara — Free Personal AI Assistant" — Python + Ollama (llama3.2:3b) running locally: chat, memory, laptop automation, and PDF/Word generation with no paid API. Screenshot of Sara running in a Windows command window, chips Python / AI / Automation, and a "View Source Code" button to https://github.com/hafizumairx-maker/Sara-Personal-Assistant. New files: assets/sara-assistant.webp, assets/sara-assistant.jpg, assets/sara-assistant-800.webp.
- Wedding card "Live Demo" now points to https://maham-wedding-invitation.netlify.app/ — the old Netlify address is dead (404), so no link to it remains anywhere in the site, including the custom-cursor label in js/script.js. The Wedding "View Source Code" button is unchanged.
- Gold badges removed from all six cybersecurity cards (and their badge-only CSS rules) — each card now shows only its number.

Honest notes from v14 still apply: og:image + twitter:image stay relative (the share host returns 403, so no absolute URL was faked); _headers works only on Netlify and .htaccess only on Apache; the public share link still serves an older version.

## v16

- Fixed the 24px horizontal overflow: the About section now clips its side reveal (`#about{overflow-x:clip}`), so the page is exactly 360px wide on a 360px phone. The reveal animation itself is unchanged, and no global body rule was added.
- Footer fully rebuilt in gold: top line "Available for freelance projects and full-time roles.", a giant responsive "Let's talk" link (bold Ivory "Let's", italic gold serif "talk") to the Contact section, with an arrow that rotates from ↗ to → on hover.
- Email row: hafizumairx@gmail.com underlined with "CLICK TO COPY" — clicking copies the address (clipboard API with a fallback) and shows "COPIED ✓" for 2 seconds.
- Bottom bar: "© 2026 Hafiz Umair Abid" left, a live Pakistan clock ("HH:MM PKT · Pakistan", Asia/Karachi, ticking every second) in the centre, and LinkedIn (real link) / Resume (placeholder button, coming soon) / Top ↑ on the right.
- Cursor: hovering "Let's talk" shows a bigger gold disc labelled "SAY HI"; hovering the email shows "COPY". Desktop only, as before.
- Old footer removed: the Navigate and Expertise columns, the round back-to-top button, and their CSS and JS are gone.

## v17

- Footer "Let's talk" is much bigger: clamp(64px, 16vw, 260px), with a 14.5vw fit rule at 700px and below so it still fits on phones. The top line and the email text are slightly bigger too, and the footer has more top padding.
- The email cursor disc is now the big 104×104px variant — the same size as the "SAY HI" disc on "Let's talk" — with the "COPY" label.
- Bottom bar text is Ivory (#F5F3ED) instead of muted grey, and the name "© 2026 Hafiz Umair Abid" is slightly bigger at 14px.
- Sara card is now a compact horizontal card: max-width 1000px, centred, with the small screenshot on the left (same display size as the Custom Packet Inspector picture) and its caption underneath, and the title, description, four bullets, chips (Python / AI / Automation) and a gold "View Source Code" button on the right. It stacks vertically on phones.
- Cybersecurity Projects reordered: 1. Custom Packet Inspector, 2. Network Sniffing & ARP Spoofing, 3. Phishing & Social Engineering, 4. WiFi & Network Security — Lab Module, 5. Memory Forensic Playbook, 6. Auto-YARA Rule Generator.
- Experience cards sit side by side on desktop (two-column grid: SecureNet left, Freelance right) and stack on phones.
- Preloader rebuilt Hammad-style: full-screen black, "HAFIZ UMAIR" top-left and "PORTFOLIO · 2026" top-right in small uppercase muted mono, a gold italic serif line in the centre ("websites, built to stay secure"), and a huge white count 000→100 at the bottom-left, counting over 2.5 seconds with leading zeros. No progress line any more. Backed by a 5s JS timer and a 5.5s CSS failsafe, so it can never trap the page; it never shows without JS and is removed under reduced motion.
- Skills boxes are slightly smaller: less padding on the cards and tighter gaps between columns, rows and icons.
- Stacked sticky project cards are back on phones and tablets: the four Web Development cards pile up as you scroll on small screens too, each sticking a little lower than the last (stick points 80px at 900px and below, 74px at 620px and below, 14px steps), just like on desktop. The v14 rule that switched stacking off below 900px is gone.
- Web project cards have their own colours and no gold wipe: AutoRaaz warm coral (#F08C66), Wedding warm amber-cream (#F2DFAF), Maid to Clean light green (#CBE9BC), My Personal Portfolio grey-white (#E9E9E5). The gold wipe hover is disabled on these four cards only (their `.proj-body::before` is `display:none`); it still runs on the cyber cards, and the Sara card is untouched. Text on the four cards is dark ink (#171207 titles, #3A3220 body) for readability, with dark-translucent chips, ink buttons and readable badges. Images and sliders are unchanged. The cursor disc takes the hovered card's own colour (coral, amber-cream, light green or grey-white) with the label staying dark ink; the gold cursor is unchanged everywhere else.

Honest notes:

- og:image + twitter:image stay relative (assets/hero-poster.jpg) — no absolute image URL could be verified to resolve; the share host returns 403 to curl, so no absolute URL was faked.
- canonical / og:url / JSON-LD / sitemap still point at the Muse share URL — the only public URL the site has; no domain invented.
- The public share link still serves the older version (pre-Experience changes); the contact form posts to Formspree, which counts as external storage and blocks updating the Muse public-share link. To publish v17, self-host this folder (Netlify, GitHub Pages, or any static host).
- _headers works only on Netlify, .htaccess only on Apache — both do nothing on the Muse share link or GitHub Pages.

## AutoRaaz

The AutoRaaz card links to its source on GitHub: https://github.com/hafizumairx-maker/AutoRaaz — and to its live demo: https://auto-raaz.netlify.app.

## Contact

- Email: hafizumairx@gmail.com
- Phone: 0321-9554332
- LinkedIn: www.linkedin.com/in/umair-abid-2283323a2
