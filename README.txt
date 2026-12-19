# SSR Piggery Farm online shop

This is a responsive starter website based on the public-facing shopping flow of the reference farm site, branded for SSR Piggery Farm.

## Included
- Mobile-friendly home page and farm information
- Product catalogue with search and category filters
- Shopping basket
- Order request sent to the farm's WhatsApp
- Piglet, breeding-stock and wholesale enquiry form
- UPI / COD preference selection
- Editable product prices and contact details

## Before publishing
1. Open `config.js`.
2. Replace `91XXXXXXXXXX` with the farm WhatsApp number (country code + digits).
3. Add verified product prices in rupees, or leave `null` to show "Price on request".
4. Add the correct UPI ID only after verifying it.
5. Replace the sample farm photos with actual SSR farm/product photos if desired.

## Important functionality limitation
This starter is a static website. The basket and WhatsApp order-request flow work in the browser. A genuine payment gateway, automatic payment verification, shared live inventory, staff/admin portal, persistent order database and customer order tracking require a secure backend and payment-provider integration. Do not collect card details on a static page. UPI QR/payment should be enabled only after the correct merchant UPI details and a secure verification workflow are configured.

## Publish
Upload the contents of this folder to a static host such as GitHub Pages or Netlify. Connect `ssrpiggeryfarm.in` only after confirming domain/DNS access. This package does not publish or modify the live domain automatically.
