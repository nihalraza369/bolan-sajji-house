import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";
import { restaurant } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-coal-2 border-t border-coal-3 pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8">
          <div>
            <span className="font-display text-2xl text-bone">
              BOLAN <span className="text-ember-bright">SAJJI HOUSE</span>
            </span>
            <p className="text-smoke text-sm mt-2 max-w-sm">
              {restaurant.address}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`https://wa.me/${restaurant.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="h-10 w-10 rounded-full border border-bone/15 flex items-center justify-center text-bone hover:border-[#25D366] hover:text-[#25D366] hover:bg-[#25D366]/10 transition-all duration-300"
            >
              <FaWhatsapp />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="h-10 w-10 rounded-full border border-bone/15 flex items-center justify-center text-bone hover:border-[#1877F2] hover:text-[#1877F2] hover:bg-[#1877F2]/10 transition-all duration-300"
            >
              <FaFacebook />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="h-10 w-10 rounded-full border border-bone/15 flex items-center justify-center text-bone hover:border-[#E4405F] hover:text-[#E4405F] hover:bg-[#E4405F]/10 transition-all duration-300"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="divider-skewer my-8" />

        <div className="flex flex-col sm:flex-row justify-between gap-2 text-smoke text-xs">
          <p>© {new Date().getFullYear()} Bolan Sajji House. All rights reserved.</p>
          <p>Gulshan-e-Iqbal, Karachi, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
