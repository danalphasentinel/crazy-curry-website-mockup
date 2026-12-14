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
    photo      opening photo (null = playful placeholder until Dan picks one)
    story      short story of the branch and its location (null = placeholder)
    eyebrow    optional: overrides the franchise CTA's FOMO line for this branch
*/
window.BRANCHES = [
  { slug: "r-papa-feu", name: "R. Papa FEU", city: "Manila", region: "Metro Manila", map: "Crazy Curry R. Papa FEU" },
  { slug: "sm-nagtahan", name: "SM Nagtahan", city: "Manila", region: "Metro Manila", map: "Crazy Curry SM Nagtahan" },
  { slug: "legarda-place", name: "Legarda Place", city: "Manila", region: "Metro Manila", map: "Crazy Curry Legarda Place" },
  { slug: "robinsons-manila", name: "Robinsons Manila", city: "Manila", region: "Metro Manila", map: "Crazy Curry Robinsons Manila" },
  { slug: "168-mall", name: "168 Mall", city: "Manila", region: "Metro Manila", map: "Crazy Curry 168 Mall" },
  { slug: "n-domingo", name: "N. Domingo", city: "Quezon City", address: "112B N. Domingo St., Quezon City", region: "Metro Manila", map: "112B N. Domingo St Quezon City", photo: "img/n-domingo-opening.webp" },
  { slug: "alimall-cubao", name: "Alimall Cubao", city: "Quezon City", region: "Metro Manila", map: "Crazy Curry Alimall Cubao" },
  { slug: "sm-fairview", name: "SM City Fairview", city: "Quezon City", region: "Metro Manila", map: "Crazy Curry SM City Fairview" },
  { slug: "ortigas-cbd", name: "Ortigas CBD", city: "Pasig", region: "Metro Manila", map: "Crazy Curry Ortigas" },
  { slug: "southgate-mall", name: "Southgate Mall", city: "Makati", region: "Metro Manila", map: "Crazy Curry Southgate Mall Makati" },
  { slug: "food-truck-circuit", name: "Food Truck, Circuit Mall", city: "Makati", region: "Metro Manila", map: "Circuit Makati" },
  { slug: "sm-imus", name: "SM Center Imus", city: "Imus, Cavite", region: "Cavite and Laguna", map: "Crazy Curry SM Center Imus" },
  { slug: "sm-rosario", name: "SM City Rosario", city: "Rosario, Cavite", address: "2nd floor, SM City Rosario, Rosario, Cavite", region: "Cavite and Laguna", map: "Crazy Curry SM City Rosario" },
  { slug: "sm-san-pedro", name: "SM San Pedro", city: "San Pedro, Laguna", region: "Cavite and Laguna", map: "Crazy Curry SM San Pedro" }
];

/* Franchise CTA, shared by every branch page. {count} becomes the number of branches. */
window.FRANCHISE_CTA = {
  eyebrow: "🔥 {count} branches and counting. Yours could be next!",
  header: "Own a piece of the craziness",
  subline: "Join the family behind the first and original curry fried chicken.",
  perks: [
    { icon: "chicken", text: "A proven bestseller" },
    { icon: "support", text: "Full training and support" },
    { icon: "heart", text: "A fun brand people love" }
  ],
  button: { label: "Franchise with us", href: "mailto:franchise@crazycurryph.com?subject=Franchise%20inquiry%20from%20{branch}%20page" },
  secondary: { label: "Or chat with us on Messenger", href: "https://m.me/crazycurryph" }
};
