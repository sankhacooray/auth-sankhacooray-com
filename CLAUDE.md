# auth-sankhacooray-com

See README.md. GitHub Pages from `main` (deploy = `git push`). Local preview: `python3 -m http.server 4491`.

## Lighthouse
<!-- lighthouse-optimized: 2026-10-31 -->
- Baseline (mobile): performance 79, accessibility 100, best-practices 96, SEO 100.
- Fixed: Font Awesome CSS/webfonts replaced by inline FA Free 6.5.2 SVGs (keep the `<i class="fa-solid fa-x"><svg…></i>` pattern, also inside the JS-rendered cards); `config.js` is `defer` and the page script is a module (runs after it); preconnect to accounts.google.com / fonts.gstatic.com; One Tap `prompt()` only runs on a browser that has signed in before (`auth-signed-in` in localStorage), so first visits log no FedCM errors.
- Left: GSI client JS size and its Google Sans font, and config.js cache TTL (GitHub Pages can't set headers).
