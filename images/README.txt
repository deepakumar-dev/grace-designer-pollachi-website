Grace Designer Pollachi — Image & Logo Assets Guide
==================================================

This folder holds all photos, logo files, favicons, and social preview images.
Every photo slot is already wired in js/site-data.js. Once your files are ready,
simply copy them into the matching folder below and fill in the `file` path in
js/site-data.js.

Recommended Format & Maximum Sizes
----------------------------------
- Format: .webp for all photos (and logo-512.webp) for fast mobile loading.
- Hero photo: about 300 KB maximum, up to 1600 px wide (4:3 aspect ratio).
- Owner & Gallery photos: about 200 KB maximum, up to 1200 px wide
  (portrait 4:5 or landscape 4:3 as noted in js/site-data.js).
- Shop photos: about 200 KB maximum, up to 1200 px wide (3:2 aspect ratio).

Folder Structure & File Names
-----------------------------
images/
  logo-192.png          (Header logo, PNG with transparent or clean background)
  logo-512.webp         (Full circular studio logo used in the hero corner badge)
  favicon.ico           (Browser tab favicon)
  apple-touch-icon.png  (180x180 icon for mobile home-screen bookmarking)
  og-image.jpg          (1200x630 social sharing preview image)

  hero/
    hero-01.webp        (Hero showcase photo, 4:3)

  owner/
    owner-at-machine.webp   (Owner Mrs. Mariya B portrait, 4:5)

  shop/
    shop-01.webp        (Studio exterior / entrance, 3:2)
    shop-02.webp        (Aari work frame station, 3:2)
    shop-03.webp        (Stitching & finishing area, 3:2)
    shop-04.webp        (Saree & dress collection display, 3:2)
    shop-05.webp        (Measurement & consultation area, 3:2)
    classes-01.webp     (Optional tailoring class photo, 3:2)

  gallery/
    bridal-blouse-01.webp ... bridal-blouse-04.webp
    aari-work-01.webp ... aari-work-04.webp
    blouses-01.webp ... blouses-04.webp
    kurti-chudidhar-01.webp ... kurti-chudidhar-04.webp
    lehenga-half-saree-01.webp ... lehenga-half-saree-03.webp
    kidswear-01.webp ... kidswear-03.webp
    classes-01.webp ... classes-03.webp

How to Activate a Photo
-----------------------
1. Copy the .webp file into the folder shown above.
2. Open js/site-data.js.
3. Find the matching entry (for example heroPhoto or gallery[0]) and change:
     file: ""
   to:
     file: "images/hero/hero-01.webp"
4. Save js/site-data.js and refresh the page — the placeholder switches
   automatically to your real photo.
