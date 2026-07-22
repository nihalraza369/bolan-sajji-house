export const restaurant = {
  name: "Bolan Sajji House",
  tagline: "Slow-fired Sajji, straight off the Balochi charcoal pit",
  address:
    "Shop No, W33F+PVM, 13 & 14 Main University Rd, Block 13 A Gulshan-e-Iqbal, Karachi, 75900, Pakistan",
  phoneDisplay: "0313 9990008",
  phoneTel: "+923139990008",
  whatsapp: "923139990008",
  rating: 4.0,
  mapsQuery:
    "Bolan+Sajji+House+13+%26+14+Main+University+Rd+Block+13+A+Gulshan-e-Iqbal+Karachi",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Bolan+Sajji+House+Gulshan-e-Iqbal+Karachi",
  hours: [
    { day: "Monday", time: "3 PM – 1 AM" },
    { day: "Tuesday", time: "3 PM – 1 AM" },
    { day: "Wednesday", time: "3 PM – 1 AM" },
    { day: "Thursday", time: "3 PM – 1 AM" },
    { day: "Friday", time: "3 PM – 1 AM" },
    { day: "Saturday", time: "3 PM – 1 AM" },
    { day: "Sunday", time: "3 PM – 1 AM" },
  ],
};

export const openHour = 15;
export const closeHour = 1;

export const menu = [
  {
    category: "Signature Sajji",
    note: "The dish we're known for — whole cuts, slow-roasted over open charcoal.",
    items: [
      {
        name: "Chicken Sajji",
        desc: "Whole chicken, marinated and charcoal-roasted the Balochi way.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Mutton Sajji",
        desc: "Tender mutton leg, slow-fired over open coals until it falls off the bone.",
        price: 2500,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop&auto=format",
      },
    ],
  },
  {
    category: "Most Ordered",
    note: "What regulars come back for.",
    items: [
      {
        name: "Brain Masala",
        desc: "Rich, spiced masala gravy — a house favourite.",
        price: 800,
        popular: true,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Kata Kat",
        desc: "Fast-fried mixed offal on the griddle, chopped and spiced sharp.",
        price: 800,
        popular: true,
        image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&h=300&fit=crop&auto=format",
      },
    ],
  },
  {
    category: "Handi & Karahi",
    items: [
      {
        name: "Chicken Handi",
        desc: "Slow-cooked in a clay-pot style creamy masala.",
        price: 900,
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Makhni Handi",
        desc: "Buttery, tomato-rich handi finished with cream.",
        price: 1000,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop&auto=format",
      },
    ],
  },
  {
    category: "Chargrilled & BBQ",
    items: [
      {
        name: "Lahori Chargha",
        desc: "Whole chicken, deep-fried Lahori style, fall-off-the-bone spiced.",
        price: 1100,
        image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Chicken Karachi Brown",
        desc: "Charcoal-browned chicken, Karachi street-style spicing.",
        price: 1000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSebLaGHNr7eDQFUTq6JSDQMd0xXO7gg-l7rRD1eoO5m8KIfgNziISwyw&s=10",
      },
      {
        name: "Chargrilled Chicken",
        desc: "Fire-grilled chicken with a smoky char.",
        price: 900,
        image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Chicken Tikka",
        desc: "Classic marinated tikka, grilled over coals.",
        price: 700,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Beef Boti",
        desc: "Charcoal-grilled beef chunks, marinated and smoky.",
        price: 900,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC28l3hjc3LYyNDoqta3cUflIbvHCOMQvOzkim7xQVvL-pv1_UJNEarQYc&s=10",
      },
      {
        name: "Beef Behari Boti",
        desc: "Bihari-style beef boti — deeply spiced and grilled.",
        price: 950,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Grill Fish",
        desc: "Whole fish, grilled over charcoal.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Grill Fish with Salad",
        desc: "Charcoal-grilled fish plated with fresh salad.",
        price: 1400,
        image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Finger Fish",
        desc: "Crisp-fried fish fingers.",
        price: 800,
        image: "https://media.currys.biz/i/currysprod/Techtalk-fish-fingers-hero",
      },
    ],
  },
  {
    category: "Fast Food",
    items: [
      {
        name: "Zinger Burger",
        desc: "Crispy fried chicken fillet burger.",
        price: 550,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&auto=format",
      },
    ],
  },
  {
    category: "Salads",
    items: [
      {
        name: "Salad with Mutton",
        desc: "Fresh salad topped with mutton.",
        price: 700,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&auto=format",
      },
      {
        name: "Fresh Salad",
        desc: "Crisp seasonal vegetables, simply dressed.",
        price: 400,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop&auto=format",
      },
    ],
  },
  {
    category: "Breads & Sides",
    items: [
      {
        name: "Parathe",
        desc: "Layered, pan-fried flatbread.",
        price: 80,
        image: "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_4:3/k%2FPhoto%2FRecipe%20Ramp%20Up%2F2022-02-Paratha%2Fparatha-stacked-top_view",
      },
      {
        name: "Roti",
        desc: "Fresh tandoor-baked flatbread.",
        price: 30,
        image: "https://www.cookwithmanali.com/wp-content/uploads/2021/07/Tandoori-Roti.jpg",
      },
      {
        name: "Cold Drink",
        desc: "Chilled soft drinks.",
        price: 80,
        image: "https://thumbs.dreamstime.com/b/poznan-poland-apr-bottles-global-soft-drink-brands-including-products-coca-cola-company-pepsico-bottles-global-soft-114614636.jpg",
      },
    ],
  },
];

export const priceMap = Object.fromEntries(
  menu.flatMap((g) => g.items.map((i) => [i.name, i.price]))
);
