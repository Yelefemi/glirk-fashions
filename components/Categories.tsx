import Link from "next/link";

const categories = [
  {
    title: "Male",
    description: "Elegant & modest styles for men",
    href: "/shop/male",
  },
  {
    title: "Female",
    description: "Timeless and graceful designs",
    href: "/shop/female",
  },
  {
    title: "Kids",
    description: "Comfortable & stylish outfits",
    href: "/shop/kids",
  },
  {
    title: "Couples",
    description: "Perfectly matched duo outfits",
    href: "/shop/couples",
  },
];

const icons = {
  Male: "👔",
  Female: "👗",
  Kids: "👶",
  Couples: "👫",
};

export default function Categories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-10 text-4xl font-bold text-center text-black">
          Shop by Category
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative rounded-2xl border border-gray-200 p-8 transition duration-300 hover:border-black hover:shadow-lg overflow-hidden"
            >
              {/* Decorative gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Icon */}
              <div className="mb-4 text-4xl transition group-hover:scale-110 duration-300">
                {icons[cat.title as keyof typeof icons]}
              </div>

              <h3 className="mb-2 text-xl font-semibold transition group-hover:text-black duration-300">
                {cat.title}
              </h3>
              <p className="mb-4 text-sm text-gray-600 transition group-hover:text-[#d4af37] duration-300">
                {cat.description}
              </p>
              <span className="text-sm font-medium text-black transition group-hover:text-[#d4af37] group-hover:underline group-hover:translate-x-1 inline-block duration-300">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
