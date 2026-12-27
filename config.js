// ============================================================
//  JUSTSNOOZE STORE — edit this file to change products, links,
//  prices and checkout. No coding needed beyond this file.
// ============================================================
window.STORE = {
  currencySymbol: "A$",
  dropEnds: "2026-12-15T20:00:00+11:00",   // countdown target (Sydney time)

  announcements: [
    "Drop 01 is live",
    "Free shipping over A$100",
    "Limited run — no restocks",
    "Praise God"
  ],

  youtube: {
    url: "https://www.youtube.com/@justsnooze10",
    channelId: "UCRzWWt5zKVzTFGn4q-D1K5g", // shows the newest upload automatically
    featuredVideoId: ""   // optional: pin one specific video instead (the part after watch?v=)
  },

  socials: {
    youtube: "https://www.youtube.com/@justsnooze10",
    tiktok: "",
    instagram: "",
    x: "",
    twitch: "",
    kick: ""
  },

  // Optional: a URL that accepts POST {email} (e.g. a Cloudflare Worker, Formspree, Resend)
  newsletterEndpoint: "",

  // FOURTHWALL (products + checkout). Paste the Storefront API token (starts with ptkn_)
  // from Fourthwall > Settings > For developers. It is a public key made for websites.
  // While empty, the sample products below are shown.
  fourthwall: {
    storefrontToken: "ptkn_b8d512da-0898-40d2-a828-fe299ebc9de3",
    currency: "AUD"
  },

  // Fallback only: if Fourthwall isn't connected, a product's `paymentLink` is used at checkout.

  // PRODUCTS
  //  type: tee | hoodie | cap | pants  (used for placeholder art until you add `image`)
  //  image: "images/xxx.png"  (drop product photos into /images and set this)
  products: [
    { id:"js-snapback", name:"JustSnooze Snapback", price:45, image:"images/cap.png",
      tags:["Collection 01","Headwear"], badge:"New",
      desc:"Royal blue flat-brim snapback with raised white JustSnooze embroidery. The one Snooze wears." , paymentLink:"" },
    { id:"js-tee-blk", name:"JustSnooze Tee — Black", price:45, type:"tee", color:"#15151d", logo:"white",
      tags:["Collection 01","Tees"], sizes:["S","M","L","XL","2XL"],
      desc:"300gsm boxy-fit cotton tee with the JustSnooze script across the chest.", paymentLink:"" },
    { id:"js-hoodie-royal", name:"JustSnooze Hoodie — Royal", price:95, type:"hoodie", color:"#1c3fc0", logo:"white",
      tags:["Collection 01","Hoodies"], badge:"Best seller", sizes:["S","M","L","XL","2XL"],
      desc:"450gsm brushed fleece, oversized fit. Royal blue to match the snapback.", paymentLink:"" },
    { id:"js-tee-wht", name:"JustSnooze Tee — White", price:45, type:"tee", color:"#f4f2ee", logo:"blue",
      tags:["Collection 01","Tees"], sizes:["S","M","L","XL","2XL"],
      desc:"Heavyweight white tee with royal blue JustSnooze script.", paymentLink:"" },
    { id:"js-hoodie-sky", name:"JustSnooze Hoodie — Sky", price:95, type:"hoodie", color:"#0a84e0", logo:"white",
      tags:["Collection 01","Hoodies"], badge:"Limited", sizes:["S","M","L","XL"],
      desc:"Sky blue colourway, oversized fit, white script on chest.", paymentLink:"" },
    { id:"js-sweats", name:"JustSnooze Sweats", price:75, type:"pants", color:"#15151d", logo:"white",
      tags:["Collection 01","Bottoms"], sizes:["S","M","L","XL"],
      desc:"Relaxed fleece sweatpants with JustSnooze script on the thigh.", paymentLink:"" },
    { id:"praise-tee", name:"Praise God Tee", price:45, type:"tee", color:"#7fc4ff", logo:"blue",
      tags:["Praise","Tees"], sizes:["S","M","L","XL","2XL"],
      desc:"Light blue heavyweight tee. JustSnooze front, Praise God on the back.", paymentLink:"" },
    { id:"js-hoodie-blk", name:"OG JustSnooze Hoodie", price:95, type:"hoodie", color:"#15151d", logo:"white",
      tags:["Collection 01","Hoodies"], soldOut:true, sizes:["M","L","XL"],
      desc:"The first one. Gone for now.", paymentLink:"" }
  ]
};
