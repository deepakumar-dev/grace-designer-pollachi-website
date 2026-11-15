# Grace Designer Pollachi — Static Website

A luxury boutique-style multi-page static website for **Grace Designer Pollachi** (women's tailoring, Aari work, machine embroidery, and tailoring classes in Pollachi, Tamil Nadu, India).

Built strictly with plain **HTML, CSS, and JavaScript** — no frameworks, no build step required, and no backend or database.

---

## Folder Structure

```text
index.html
about.html
services.html
classes.html
gallery.html
custom-orders.html
reviews.html
offers.html
contact.html
404.html
robots.txt
sitemap.xml
css/styles.css
js/site-data.js
js/main.js
images/README.txt
README.md
```

---

## 1. How to Run Locally

Because this is a pure static site, you can preview it with any simple static server from the project root:

- **Python 3**:
  ```bash
  python3 -m http.server 8080
  ```
  Then open `http://localhost:8080`.
- **Node (`serve`)**:
  ```bash
  npx serve .
  ```
- **VS Code**: Install the *Live Server* extension, right-click `index.html`, and choose **Open with Live Server**.

---

## 2. How to Change Business Details (`js/site-data.js`)

All phone numbers, prices, services, shop collection items, classes info, FAQ, opening hours, branch locations, review URLs, and form settings live in **one file**: `js/site-data.js`.

Common edits in `js/site-data.js`:

1. **Phone / WhatsApp Numbers**: Update `phones.main` and `phones.secondary`.
2. **Site Domain**: Replace `siteUrl: "https://TO_CONFIRM.pages.dev"` with your live domain, and update the matching URLs in `robots.txt`, `sitemap.xml`, and HTML `<link rel="canonical">` tags.
3. **Enquiry Form Email Delivery (Web3Forms)**:
   - Get a free access key from [Web3Forms](https://web3forms.com/).
   - Replace `formAccessKey: "TO_CONFIRM_FORM_KEY"` with your key.
   - Until then, visitors can always click **"Send this on WhatsApp instead"** under every form.
4. **Shop Address & Google Maps Link**:
   - Fill `address.street`, `address.locality`, `address.postalCode`, and `mapLink`.
   - Change `showAddress: false` to `showAddress: true`.
   - The address card on `contact.html` and `LocalBusiness` JSON-LD schema on `index.html` will appear automatically.
5. **Review Links**: Paste your Google Review URL into `reviewLinks.googleReviewUrl` and Justdial URL into `reviewLinks.justdialReviewUrl`. Buttons appear automatically once filled.
6. **Optional Experience & Class Fields**: Fill `ownerExperienceYears`, `classes.classFee`, `classes.classDuration`, `classes.classTimings`, or `classes.certificateNote` whenever you are ready to display them.

---

## 3. How to Add Photos and the Logo

See `images/README.txt` for full image sizes and naming conventions.

1. Place your logo files in `images/`:
   - `images/logo-192.png` (header)
   - `images/logo-512.webp` (hero corner badge)
   - `images/favicon.ico`, `images/apple-touch-icon.png`, `images/og-image.jpg`
   *(While logo files are not present, the site cleanly shows the studio name in typography with no broken image.)*
2. Place your `.webp` photos in `images/hero/`, `images/owner/`, `images/shop/`, and `images/gallery/`.
3. Open `js/site-data.js` and fill the corresponding `file: ""` value (for example `file: "images/hero/hero-01.webp"`).
4. Once you want to hide `"Photo to be added"` labels on any remaining empty slots, set `showPlaceholderLabels: false` in `js/site-data.js`.

---

## 4. How to Deploy to a Static Host

Upload the entire folder directly to any static host — **no build command needed**:

- **Cloudflare Pages**: Connect your repository or upload the folder with Build command left empty and Output directory set to `/`.
- **Netlify**: Drag and drop the folder in Netlify Drop, or deploy with Publish directory `.` and no build command.
- **GitHub Pages**: Push files to your repository and enable GitHub Pages on the `main` branch root.
- **Vercel**: Deploy as a static site (Framework Preset: *Other*, Output Directory: `.`).
