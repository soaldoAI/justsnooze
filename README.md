# JustSnooze Store — justsnooze.store

Official merch store for the [JustSnooze YouTube channel](https://www.youtube.com/@justsnooze10).

| | |
|---|---|
| Live site | https://justsnooze.store (currently a "Coming soon" page on purpose) |
| Dev / test site | https://dev.justsnooze-store.pages.dev (full store) |
| Products, orders, checkout, payouts | Fourthwall shop `justsnooze` → https://justsnooze-shop.fourthwall.com |
| Hosting | Cloudflare Pages, project `justsnooze-store` |
| Domain | justsnooze.store (registered at Hostinger, DNS on Cloudflare) |

## How it works

A plain static site with no build step and no framework. You can edit the files with any text editor or AI assistant.

```
index.html          the whole store: layout, styles and script
config.js           everything you'd normally change: products, text, links, Fourthwall key
_headers            Cloudflare security and caching headers
images/             logo, avatar, favicon
coming-soon/        the holding page currently on justsnooze.store
```

- **Products come from Fourthwall automatically.** Add or edit products in the Fourthwall dashboard and they appear on the site, with nothing to change here. Fourthwall collections become the filter buttons.
- While the Fourthwall shop has **0 products**, the site shows the sample products listed in `config.js`.
- **Checkout** sends the cart to Fourthwall's secure checkout. No card data ever touches this site.
- `config.js` contains the Fourthwall **Storefront token** (`ptkn_…`). This is Fourthwall's *public* website key. It can only read products and start a checkout, and it's meant to be in website code. Never put any other key or password in this repo, because it's public.

## Making changes

1. Edit the files. Most everyday changes are in `config.js`.
2. Test locally by opening `index.html` in a browser, or serve the folder with `npx serve .`.
3. Deploy to the **dev** site first and check it on a phone and a computer.
4. Only after checking dev, deploy to **production** (justsnooze.store).

**Deploying (current manual method):** Cloudflare dashboard → Workers & Pages → `justsnooze-store` → *Create deployment*:
- **Preview**, name `dev`, upload the site files → https://dev.justsnooze-store.pages.dev
- **Production**, upload the files → https://justsnooze.store

Before the store goes live, remove `<meta name="robots" content="noindex">` from `index.html` so Google can index it.

## Status

### Done
- Domain moved to Cloudflare, HTTPS on `justsnooze.store` and `www`
- Coming-soon page on the live domain, full store on dev
- Design: dark streetwear look, blue JustSnooze cap logo, animated avatar with floating Z Z Z, scrolling banner, drop countdown, YouTube section
- Tested on 6 screen sizes (phone → desktop), security headers, safe text rendering
- Fourthwall connected (products, AUD prices, sizes, collections, checkout)

### To do — shop owners (in Fourthwall)
1. Add real products (the shop currently has 0)
2. Order a sample to Sydney to check quality and delivery time
3. Set up payouts: Settings → Billing and payouts
4. Connect YouTube: Apps → YouTube (merch shelf under videos)
5. Add socials (TikTok, Instagram, X) and a featured video ID to `config.js`

### To do — site
1. Shipping, Returns, Privacy and Terms pages (footer links are placeholders)
2. Real email sign-up list (`newsletterEndpoint` in `config.js`; the form currently says "sign-ups open soon")
3. Real drop date (`dropEnds`) and banner text (`announcements`) to match Fourthwall's shipping settings
4. Push dev to live once approved
