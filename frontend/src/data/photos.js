// Central photo lists.
// GALLERY_PHOTOS -> shown in the "my kuuchi pics" grid.
// SCRAPBOOK_PHOTOS -> shown in the "Memory Wall" taped scrapbook.
// NOTE: The couple/favorite photo (image17.jpeg / favimage.jpeg) is intentionally
// EXCLUDED from both lists — it has its own special reveal in FavoritePicture.jsx.

export const GALLERY_PHOTOS = [
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/4p48vz0t_image1.jpeg",
    caption: "gold hour, gold soul ✨",
    rotate: -6,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/9urg6ccp_image2.jpeg",
    caption: "just chillin', looking iconic",
    rotate: 5,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/wdapu9lc_image3.jpeg",
    caption: "the smile that fixes bad days",
    rotate: -4,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/d1nplzuj_image4.jpeg",
    caption: "main character energy 🌸",
    rotate: 7,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/0d0q42al_image5.jpeg",
    caption: "poser alert 💙💕",
    rotate: -3,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/b00wwvob_image6.jpeg",
    caption: "twirl like nobody's watching",
    rotate: 6,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/i58gpf1o_image7.jpeg",
    caption: "festive queen 👑",
    rotate: -5,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/q241b3or_image9.jpeg",
    caption: "side-eye but make it cute",
    rotate: 4,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/czzlm4oy_image10.jpeg",
    caption: "sunshine, personified ☀️",
    rotate: -7,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/gtdba0c3_image21.jpeg",
    caption: "lakeside daydream 🌿",
    rotate: 4,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/orbf519j_image23.jpeg",
    caption: "framed in my heart 💗",
    rotate: -5,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/6oqxikvh_image25.jpeg",
    caption: "vintage bestie era 🖤",
    rotate: 6,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/8r6ryqgw_image%2027.jpeg",
    caption: "teddy hugs only 🧸💛",
    rotate: -3,
  },
  {
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/tzjrqnen_image28.jpeg",
    caption: "certified cutie since day one 🌷",
    rotate: 5,
  },
];

// Scrapbook has all the photos except the special couple reveal one.
export const SCRAPBOOK_PHOTOS = [
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/4p48vz0t_image1.jpeg", rotate: -6 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/9urg6ccp_image2.jpeg", rotate: 5 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/wdapu9lc_image3.jpeg", rotate: -4 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/d1nplzuj_image4.jpeg", rotate: 7 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/0d0q42al_image5.jpeg", rotate: -3 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/b00wwvob_image6.jpeg", rotate: 6 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/i58gpf1o_image7.jpeg", rotate: -5 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/q241b3or_image9.jpeg", rotate: 4 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/czzlm4oy_image10.jpeg", rotate: -7 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/p8szezle_image11.jpeg", rotate: 3 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/5pxqcb50_image12.jpeg", rotate: -6 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/s5swmhtd_image13.jpeg", rotate: 5 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/5z9mn7b5_image14.jpeg", rotate: -4 },
  { url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/hyp6ap2c_image15.jpeg", rotate: 7 },
];

// Backwards-compat alias
export const PHOTOS = GALLERY_PHOTOS;
