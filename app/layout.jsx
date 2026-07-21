import { Anton, Manrope } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "Bolan Sajji House | Authentic Balochi Sajji & BBQ, Karachi",
  description:
    "Bolan Sajji House in Gulshan-e-Iqbal, Karachi — slow-roasted Chicken & Mutton Sajji, Kata Kat, Chicken Handi, chargrilled BBQ and more. Open daily 3PM–1AM. Order or reserve now.",
  keywords: [
    "Bolan Sajji House",
    "Sajji Karachi",
    "Gulshan-e-Iqbal restaurant",
    "Balochi Sajji",
    "Kata Kat Karachi",
    "Chicken Handi",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} font-body bg-coal text-bone antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
