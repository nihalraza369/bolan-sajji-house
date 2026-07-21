# Bolan Sajji House — Website

Next.js 14 + React + Tailwind CSS website for **Bolan Sajji House**, Gulshan-e-Iqbal, Karachi. Fully mobile responsive, with animations (Framer Motion), a live "Open Now / Closed" badge (Karachi time), an interactive menu with a WhatsApp-based ordering cart, embedded Google Map, and rating display.

## Kaise chalayen (How to run)

1. Is folder ko unzip karke terminal mein open karein.
2. Dependencies install karein:
   ```
   npm install
   ```
3. Local dev server chalayein:
   ```
   npm run dev
   ```
4. Browser mein kholein: `http://localhost:3000`

## Production build (deploy ke liye)

```
npm run build
npm start
```

Ya seedha [Vercel](https://vercel.com) par is folder ko upload/deploy kar dein (Next.js ke liye sabse aasaan tareeqa hai, free tier available hai).

## Project structure

```
app/                  → Next.js App Router pages, layout, global CSS
components/           → Navbar, Hero, About, Menu, Reviews, Location, Footer, OpenBadge
lib/data.js           → Restaurant info, hours, aur menu data (yahan se edit karein)
```

## Content jo aap khud edit kar sakte hain

- **`lib/data.js`** — sab se important file. Yahan se aap:
  - Menu items, categories, descriptions edit/add/remove kar sakte hain.
  - Prices add karna chahen to har item object mein `price` field add karke `components/Menu.jsx` mein display kar sakte hain (abhi prices website par show nahi ho rahi, kyunki aapne prices nahi diye the).
  - WhatsApp number, phone number, address, Google Maps link, aur hours change kar sakte hain.

- **Logo / Photos** — abhi website text-based hai (koi photo/logo nahi tha diya gaya). Agar aap restaurant ki asli photos (sajji, handi, interior) den, to hero section aur menu cards mein easily add ho sakti hain — bas mujhe photos bhej dein, main integrate kar dunga.

## Order / WhatsApp

Menu section mein har item ke saamne **+** button hai — customer items select karke neeche floating **"Send Order"** button se seedha aapke WhatsApp number (0313 9990008) par order bhej sakta hai, saath hi item list bhi automatically message mein aa jaati hai.

## Design notes

- Color theme: charcoal black background + red/ember tones (jaisa aapne bataya tha ke restaurant mein red color hai) + subtle brass/gold accents for ratings.
- "Ember" animation hero section mein charcoal-fire jaisa feel dene ke liye hai.
- Sab kuch mobile-first hai — chhoti screen se le kar desktop tak test kiya gaya hai.

Koi bhi changes (colors, more menu items, photos, prices, online payment, table reservation) chahiye ho to bata dijiye.
