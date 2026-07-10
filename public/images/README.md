# Adding real photos

This site is wired up to use real, self-hosted photos instead of stock
images. I couldn't pull the photos directly from Instagram or Facebook —
those platforms sign and expire their image URLs and block hotlinking, so
any link copied from there today would break within hours. The fix is to
save the actual files here instead.

Drop the following files into this folder (`public/images/`), using these
exact names, and the site will pick them up automatically on next build —
no code changes needed:

| File name         | Where it's used                          | Suggested shape |
|--------------------|-------------------------------------------|------------------|
| `hero.jpg`         | Home page, full-bleed hero background     | Landscape, 1600×1000px+ |
| `founder.jpg`       | About page, Meryam's portrait              | Portrait, 800×1000px+ (her Instagram profile photo or any clear headshot works well) |
| `gallery-1.jpg`     | Home gallery grid                          | Portrait, ~1200×1500px |
| `gallery-2.jpg`     | Home gallery grid                          | Portrait, ~1200×1500px |
| `gallery-3.jpg`     | Home gallery grid                          | Portrait, ~1200×1500px |
| `gallery-4.jpg`     | Home gallery grid                          | Portrait, ~1200×1500px |
| `gallery-5.jpg`     | About page feature image                   | Portrait, ~1200×1500px |
| `gallery-6.jpg`     | Home gallery grid                          | Portrait, ~1200×1500px |

## How to get the real files

1. Open the photo on Instagram or Facebook.
2. Use "Save image" / download it to your computer (on mobile, a screenshot
   or the platform's own save/share option works too).
3. Rename the downloaded file to match the table above.
4. Drop it into this `public/images/` folder, replacing nothing else.
5. Run `npm run build` again (or just refresh in dev mode).

## What happens if a file is missing

Nothing breaks. Every image on the site uses a `SmartImage` component that
falls back to an on-brand gradient placeholder (with the salon's swatch
mark) instead of a broken-image icon, so the site always looks intentional
even before real photos are added.
