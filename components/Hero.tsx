import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-[#0f0f0f] text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left Content */}
          <div>
            <p className="mb-4 text-sm uppercase tracking-widest text-gray-400 transition group-hover:text-[#d4af37]">
              Modest • Elegant • Timeless
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
              Fashion for <span className="text-[#d4af37]">Every Occasion</span>,  
              <br /> Designed with Purpose
            </h1>

            <p className="mb-8 text-gray-300 transition hover:text-[#d4af37]">
              Discover modest outfits for men, women, kids, and couples — from
              ready-to-wear collections to custom designs by trusted designers
              and tailors.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="rounded-full bg-[#d4af37] px-8 py-3 text-sm font-medium text-black hover:opacity-90 transition"
              >
                Shop Collections
              </Link>

              <Link
                href="/Fashion-Hub"
                className="rounded-full border border-black px-8 py-3 text-sm font-medium text-white hover:bg-[#d4af37] hover:text-black hover:border-[#d4af37] transition"
              >
                Visit Fashion Hub
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-[400px] rounded-3xl overflow-hidden">
            <Image
              src="/images/ransford-quaye-Ab6EAuhQGRI-unsplash.jpg"
              alt="Fashion Hero"
              width={600}
              height={400}
              className="w-full h-full object-cover"
              priority
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
