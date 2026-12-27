# Notes for AI assistants (ChatGPT, Codex, Claude, Copilot …)

Read `README.md` first for what the project is and its current status.

## Rules
- Keep it a **plain static site**: `index.html` + `config.js` + `_headers` + `images/`. No frameworks, no build step, no npm dependencies, unless the owners explicitly ask.
- Put content and settings in `config.js`. Change `index.html` only for layout, design or behaviour.
- **This repo is public.** Never commit secrets: no API keys, passwords, Cloudflare tokens or Fourthwall Open API credentials. The only key allowed is the Fourthwall Storefront token (`ptkn_…`), which is public by design.
- Product data comes from the Fourthwall Storefront API (`https://storefront-api.fourthwall.com/v1/`, docs: https://docs.fourthwall.com/storefront). Do not hard-code real products. The `products` array in `config.js` is only a fallback for when the shop is empty.
- Any text that comes from Fourthwall must go through `esc()` before being inserted as HTML. Descriptions are converted to plain text with `plain()`.
- If you add a new outside service (fonts, images, scripts, API calls), also allow it in the `Content-Security-Policy` in `_headers`, or the browser will block it.
- Test every change on a phone-sized screen (~375px wide) and on desktop. Check that nothing scrolls sideways, buttons are easy to tap, and the cart → checkout flow still works.
- Changes go to the **dev** site first; production (justsnooze.store) only after the owners approve.

## Design
- Dark background `#0b0b10`, royal blue accent `#2f7bff`, light blue `#7fc4ff`, off-white text `#f4f2ee`.
- Fonts: Anton (headlines, uppercase) and Inter (body).
- Logo files are in `images/`: `wordmark-white.png` for dark backgrounds, `wordmark-blue.png` for light ones.
- Don't add other brands' logos (for example New Era) to merch or the site.

## Key parts of index.html
- `art()` draws placeholder garments when a product has no photo
- `loadFourthwall()` / `mapOffer()` load and convert Fourthwall products
- `checkout()` creates a Fourthwall cart and redirects to `https://justsnooze-shop.fourthwall.com/cart/checkout?cartId=…&currency=AUD`
