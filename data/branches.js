/*
  Crazy Curry branch data: one entry per branch page (branch.html?b=<slug>).
  Edit here and every branch page updates.

  Fields
    slug       used in the link: branch.html?b=n-domingo
    name       big BRANCH NAME under the opening photo
    city       short area line
    address    full address if known (falls back to city)
    region     "Metro Manila" or "Cavite and Laguna"
    map        Google Maps search text for the Directions button
    photo      branch photo, 4:3 (null = playful placeholder until Dan picks one)
    focus      optional: which part of the photo stays in view on wide screens (0% = top, 100% = bottom)
    story      short story of the branch and its location (null = placeholder)
    eyebrow    optional: overrides the small line above the franchise headline for this branch
*/
window.BRANCHES = [
  { slug: "r-papa-feu", name: "R. Papa FEU", city: "Manila", region: "Metro Manila", map: "Crazy Curry R. Papa FEU", photo: "img/branches/r-papa-feu.webp" },
  { slug: "sm-nagtahan", name: "SM Nagtahan", city: "Manila", region: "Metro Manila", map: "Crazy Curry SM Nagtahan", photo: "img/branches/sm-nagtahan.webp" },
  { slug: "legarda-place", name: "Legarda Place", city: "Manila", region: "Metro Manila", map: "Crazy Curry Legarda Place", photo: "img/branches/legarda-place.webp" },
  { slug: "robinsons-manila", name: "Robinsons Manila", city: "Manila", region: "Metro Manila", map: "Crazy Curry Robinsons Manila", photo: "img/branches/robinsons-manila.webp", focus: "100%" },
  { slug: "168-mall", name: "168 Mall", city: "Manila", region: "Metro Manila", map: "Crazy Curry 168 Mall", photo: "img/branches/168-mall.webp", focus: "75%" },
  { slug: "n-domingo", name: "N. Domingo", city: "Quezon City", address: "112B N. Domingo St., Quezon City", region: "Metro Manila", map: "112B N. Domingo St Quezon City", photo: "img/branches/n-domingo.webp" },
  { slug: "alimall-cubao", name: "Alimall Cubao", city: "Quezon City", region: "Metro Manila", map: "Crazy Curry Alimall Cubao", photo: "img/branches/alimall-cubao.webp" },
  { slug: "sm-fairview", name: "SM City Fairview", city: "Quezon City", region: "Metro Manila", map: "Crazy Curry SM City Fairview", photo: "img/branches/sm-fairview.webp", focus: "75%" },
  { slug: "ortigas-cbd", name: "Ortigas CBD", city: "Pasig", region: "Metro Manila", map: "Crazy Curry Ortigas", photo: "img/branches/ortigas-cbd.webp" },
  { slug: "southgate-mall", name: "Southgate Mall", city: "Makati", region: "Metro Manila", map: "Crazy Curry Southgate Mall Makati", photo: "img/branches/southgate-mall.webp" },
  { slug: "food-truck-circuit", name: "Food Truck, Circuit Mall", city: "Makati", region: "Metro Manila", map: "Circuit Makati", photo: "img/branches/food-truck-circuit.webp" },
  { slug: "sm-imus", name: "SM Center Imus", city: "Imus, Cavite", region: "Cavite and Laguna", map: "Crazy Curry SM Center Imus", photo: "img/branches/sm-imus.webp" },
  { slug: "sm-rosario", name: "SM City Rosario", city: "Rosario, Cavite", address: "2nd floor, SM City Rosario, Rosario, Cavite", region: "Cavite and Laguna", map: "Crazy Curry SM City Rosario", photo: "img/branches/sm-rosario.webp" },
  { slug: "sm-san-pedro", name: "SM San Pedro", city: "San Pedro, Laguna", region: "Cavite and Laguna", map: "Crazy Curry SM San Pedro", photo: "img/branches/sm-san-pedro.webp" }
];

/* Franchise CTA, shared by every branch page. {count} becomes the number of branches. */
window.FRANCHISE_CTA = {
  eyebrow: "🔥 {count} branches and counting. Yours could be next!",
  header: "Own a piece of the craziness",
  emphasis: "craziness",
  subline: "Join the family behind the first and original curry fried chicken.",
  perks: [
    { icon: "chicken", text: "A proven bestseller" },
    { icon: "support", text: "Full training and support" },
    { icon: "heart", text: "A fun brand people love" }
  ],
  button: { label: "Franchise with us", href: "mailto:franchise@crazycurryph.com?subject=Franchise%20inquiry%20from%20{branch}%20page" },
  secondary: { label: "Or chat with us on Messenger", href: "https://m.me/crazycurryph" }
};
