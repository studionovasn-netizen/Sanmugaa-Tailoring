# SANMUGAA Tailoring & Boutique Website

## Quick Setup (edit `data.js`)
1. `SHOP.whatsapp`: WhatsApp number with country code, digits only (e.g. `'94771234567'`). While empty, WhatsApp opens asking the sender to pick a contact.
2. Add `phone`, `email`, `hoursEn` / `hoursTa`, `instagram`, `facebook`, and the Google Maps "Embed a map" iframe `src` URL to `SHOP.mapEmbed`.
3. Put product photos in `images/` and update `PRODUCTS` (order: `[front, side, back]`). Leave `imgs: []` to display a tailored hanger illustration marked "Photo coming soon".
4. Replace sample prices and fabric/stitching details in `PRODUCTS`.
5. Optional: Add extra studio photos to `GALLERY` (when empty, the Lookbook page automatically showcases all photographed dress angles).

## What's Included
- **Interactive Boutique Rail**: 3D swaying hanging dresses with drag/swipe, arrows, and dot navigation.
- **Bilingual (English & தமிழ்)**: Full UI, forms, FAQ, size guide and WhatsApp messages switch instantly.
- **Product Detail Stage**: Front / Side / Back 3D flip views, zoom lightbox, colour swatches, size pills, expandable custom measurement inputs, and size guide chart.
- **Collections Search & Filter**: Category counts, live search, sorting, and saved wishlist (`localStorage`).
- **Lookbook Gallery**: Filterable photo showcase with keyboard-enabled fullscreen lightbox.
- **Custom Tailoring & Booking**: Selectable services, reference photo preview, validated forms, copy-message buttons, and floating WhatsApp chat button.
- **Shopping Bag**: Variant merging, quantity steppers, order summary copy, and WhatsApp enquiry export.

## Publish on GitHub Pages
Create a repository, upload all files (`index.html` at the top level), then go to **Settings > Pages > Deploy from a branch > main > / (root)**.

## Needs a Backend Later
Online payments, live stock tracking, admin editing panel, and automatic server-side image uploads (currently the bag & wishlist save in the visitor's browser via `localStorage`).
