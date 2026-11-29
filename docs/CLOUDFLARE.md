# Cloudflare deployment (sana-quran)

**عربي:** الموقع منشور كـ Cloudflare Worker اسمه `sana-quran` على `sana-quran.livepm8.workers.dev` (الإصدار 4، نُشر يدوياً بـ wrangler في 26 نوفمبر 2026). تمت مقارنته في 29 نوفمبر مع `main` (commit `6536729`): ملفات `data/` الـ12 مطابقة حرفياً، و`server.js` نفس المنطق، و`public/` نفس عدد الملفات (797). يعني **المحتوى غير متأخر**؛ الناقص في GitHub كان طبقة Cloudflare فقط، وهذا الملف يضيفها.

**English:** The site runs as Cloudflare Worker `sana-quran` at `sana-quran.livepm8.workers.dev` (version 4, deployed manually with wrangler on 2026-11-26). Compared on 2026-11-29 with `main` (`6536729`): all 12 `data/` files are byte-identical, `server.js` has the same logic, and `public/` has the same file count (797). The content is **not behind**; GitHub was only missing the Cloudflare layer, which this branch adds.

## Files
- `wrangler.jsonc` — matches the live Worker settings (`nodejs_compat`, `ASSETS` binding on `./public`, workers.dev on, no custom domain).
- `cf/worker-adapter.extracted.js` — **reference only**, extracted from the deployed bundle: Node shims (http/fs/path/zlib/crypto backed by inlined files) and the `fetch` → `handleRequest` bridge, with the server module and inlined data omitted.
- `.dev.vars.example` — optional variable names only (none are set on live).

## Missing piece
The original `cf/` build sources (the script that bundles `server.js` + inlines `data/` into `cf/dist/worker.js`) were **not** part of the deploy and are not in this repo. `wrangler.jsonc` points at `cf/dist/worker.js`, so a build step must be recreated (using the adapter above as reference) before `wrangler deploy` works from this repo.

## Hosting note
There are two live copies: Cloudflare (workers.dev) and Vercel (`sana-quran-nu.vercel.app`). Pick one as primary.
