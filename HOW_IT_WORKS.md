# LittleParole website: how it works

A small, free, static website. No database, no build step, no payments: checkout stays on Etsy. Everything is plain HTML, CSS and a little JavaScript, so you can read and change any of it.

---

## 1. What's in the folder

```
littleparole-site/
├── index.html        Home page
├── shop.html         Catalogue (all products, with filters)
├── about.html        Your story
├── free.html         Free printable + email signup
├── sayings.html      Illustrated sayings page (images in images/sayings/)
├── css/style.css     All the styling (colours, fonts, layout)
├── js/site.js        Builds the product cards + photo placeholders
├── data/products.json  THE product list (the only file you edit to add products)
├── images/           Your photos (see images/README.md for file names)
└── HOW_IT_WORKS.md   This file
```

Each `.html` file is a complete page. The header (logo + menu) and footer are copied into every page; if you change the menu, change it in all four files.

---

## 2. How the product cards work

You never write product HTML by hand. Instead:

1. `data/products.json` holds a list of products.
2. When a page loads, `js/site.js` reads that file and turns each entry into a card.
3. On the home page (`data-products="featured"`) it shows only products with `"featured": true`. On the shop page (`data-products="all"`) it shows everything, and the filter buttons hide or show cards by `category`.

One product looks like this:

```json
{
  "title": "Days of the Week",
  "italian": "I giorni della settimana",
  "description": "School days and weekend, with a spot for a sticker to mark today.",
  "category": "routine",
  "price": "£2.50",
  "image": "images/days.jpg",
  "url": "https://www.etsy.com/listing/…",
  "featured": true
}
```

- **category** must be one of: `routine`, `learning`, `gifts`, `languages`. These match the filter buttons and the three boxes on the home page.
- **featured** is optional; leave it out (or `false`) to show the product only in the shop.
- **url**: some products currently link to an Etsy shop search (e.g. `…/shop/LittleParole?search_query=feelings`) because I didn't have their exact listing link. Replace those with the real listing URL: open the listing on Etsy, copy the address, and delete everything from `?` onwards.

### To add a product
Copy an existing block, paste it after it, change the values. Watch the commas: every block except the last ends with `},`. If the shop page shows "Products couldn't load", there's almost certainly a missing or extra comma. Paste the file into jsonlint.com to find it.

### To change a price
Edit `"price"` in `products.json`. (Etsy remains the real price; keep them in sync.)

---

## 3. Photos

Put JPGs in `images/` using the names listed in `images/README.md`. Until a photo exists, a cream box with its file name appears instead. That's the placeholder logic at the top of `js/site.js`.

---

## 4. Changing text, colours, fonts

- **Text**: edit the `.html` files directly. Headline, intro, the three "ways families use them" boxes and the About story are all plain text.
- **Colours**: the top of `css/style.css` has the palette (`--cream`, `--navy`, `--pink`, `--sage`, `--mustard`). Change a value once and it updates everywhere.
- **Fonts**: headings use EB Garamond (loaded from Google Fonts in each page's `<head>`); body text uses the system font.
- **Logo**: the two overlapping circles are a small inline SVG in each page's header. Swap the colours there, or replace it with `<img src="images/logo.png">`.

---

## 5. Connecting the email signup

The form on `free.html` is a placeholder that does nothing yet.

1. Sign up for a free email tool (MailerLite and Kit both have free plans; check the current limits).
2. Create a signup form and an automatic welcome email that contains the link to your free printable PDF.
3. In the tool, find **"Embed form" → HTML code** and copy it.
4. In `free.html`, replace everything between the two `====` comment lines with that code.
5. Test it with your own email.

---

## 6. Previewing on your computer

Because the product list is loaded from a separate file, **double-clicking `index.html` won't show the products** (browsers block that for local files). Instead, in a terminal:

```bash
cd littleparole-site
python3 -m http.server 8000
```

then open http://localhost:8000.

---

## 7. Publishing free on GitHub Pages

1. Create a new public repository on GitHub, e.g. `littleparole`.
2. Upload the contents of this folder (so `index.html` sits at the top level of the repo).
3. Repo **Settings → Pages → Build and deployment**: Source "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/littleparole/`.

To update later: edit files, commit, push. The site refreshes within a minute or two.

### Optional: your own domain (~£10/year)
Buy e.g. `littleparole.com` from any registrar, then in **Settings → Pages → Custom domain** enter it. GitHub shows you the DNS records to add at the registrar. Tick "Enforce HTTPS" once it's available.

---

## 8. After it's live

- **Instagram bio**: link to the site (or keep Etsy and add the site as a second link).
- **Pinterest**: in your Pinterest business settings, "Claim" your website so your pins get attribution.
- **Etsy**: add the site link to your shop's About section.

---

## 9. Adding a new saying

Export the page from your PDF as a JPG (landscape, ~1300 px wide), save it in `images/sayings/`, then in `sayings.html` copy one `<figure class="saying">…</figure>` block, paste it below the last one, and change the image path, the two phrases and the "Literally" line.

---

## 10. Ideas for later

- **Ideas & resources pages** ("Italian names that work in English", illustrated sayings, how we use the routine wall). Copy `about.html`, rename it, write the content, and add it to the menu in every page. These are the pages most likely to bring visitors from Google over time.
- **Auto-filled catalogue**: use your Etsy API key with a small Python script to regenerate `products.json` from your live listings, so you never update the site by hand. (Your `etsy_market_scan.py` already shows how to call the API.)
- **Italian version** of key pages for parents in Italy.
