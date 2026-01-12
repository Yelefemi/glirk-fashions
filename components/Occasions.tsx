import Link from "next/link";

const occasions = [
  { title: "Wedding", href: "/shop/wedding" },
  { title: "Corporate", href: "/shop/corporate" },
  { title: "Bridal Shower", href: "/shop/bridal-shower" },
  { title: "Valentine", href: "/shop/valentine" },
  { title: "Traditional", href: "/shop/traditional" },
  { title: "Casual", href: "/shop/casual" },
];

const occasionIcons = {
  Wedding: "💍",
  Corporate: "💼",
  "Bridal Shower": "🎉",
  Valentine: "❤️",
  Traditional: "👑",
  Casual: "😊",
};

export default function Occasions() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-black">Shop by Occasion</h2>
          <Link href="/shop" className="text-sm font-medium underline hover:no-underline hover:text-black transition">
            View all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {occasions.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative rounded-2xl bg-white p-8 shadow-sm transition duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
            >
              {/* Decorative gradient orbs */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-2xl"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-[#d4af37]/10 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-2xl"></div>

              {/* Icon */}
              <div className="mb-4 text-5xl transition group-hover:scale-125 group-hover:rotate-6 duration-300">
                {occasionIcons[item.title as keyof typeof occasionIcons]}
              </div>

              <h3 className="mb-2 text-xl font-semibold transition group-hover:text-[#d4af37] duration-300">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 transition group-hover:text-[#d4af37] duration-300">
                Explore curated outfits for {item.title.toLowerCase()} events
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-black transition group-hover:text-[#d4af37] group-hover:underline group-hover:translate-x-1 duration-300">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
