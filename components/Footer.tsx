import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-2xl font-bold text-white">GLIRK Fashion</h3>
            <p className="max-w-sm text-sm">
              Modest, elegant, and timeless fashion for all ages and occasions.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex gap-12">
            <div>
              <h4 className="mb-3 font-semibold text-white">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/shop/male" className="text-white transition hover:text-[#d4af37]">Male</Link></li>
                <li><Link href="/shop/female" className="text-white transition hover:text-[#d4af37]">Female</Link></li>
                <li><Link href="/shop/kids" className="text-white transition hover:text-[#d4af37]">Kids</Link></li>
                <li><Link href="/shop/couples" className="text-white transition hover:text-[#d4af37]">Couples</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 font-semibold text-white">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="text-white transition hover:text-[#d4af37]">About Us</Link></li>
                <li><Link href="/Fashion-Hub" className="text-white transition hover:text-[#d4af37]">Fashion Hub</Link></li>
                <li><Link href="/Designers/join" className="text-white transition hover:text-[#d4af37]">Become a Designer</Link></li>
                <li><Link href="/Contact-Us" className="text-white transition hover:text-[#d4af37]">Contact</Link></li>
              </ul>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="mb-3 font-semibold text-white">Contact</h4>
            <address className="not-italic text-sm leading-relaxed">
              123 GLIRK Fashion St.<br />
              Lagos, Nigeria<br />
              Phone: +234 800 123 4567<br />
              Email: info@glirkfashion.com
            </address>

            <div className="mt-6 flex space-x-4">
              <a href="#" aria-label="Instagram" className="text-white transition hover:text-[#d4af37]">
                Instagram
              </a>
              <a href="#" aria-label="Facebook" className="text-white transition hover:text-[#d4af37]">
                Facebook
              </a>
              <a href="#" aria-label="Twitter" className="text-white transition hover:text-[#d4af37]">
                Twitter
              </a>
              <a href="#" aria-label="TikTok" className="text-white transition hover:text-[#d4af37]">
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-xs text-white transition hover:text-[#d4af37]">
          &copy; {new Date().getFullYear()} GLIRK Fashion. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
