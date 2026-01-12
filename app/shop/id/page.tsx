"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";

type Product = {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  description: string;
  image: string;
};

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Elegant Male Suit",
    category: "Male",
    occasion: "Wedding",
    price: 15000,
    description: "A finely tailored male suit perfect for weddings and formal events.",
    image: "/products/male-suit.jpg",
  },
  {
    id: 2,
    name: "Modest Female Dress",
    category: "Female",
    occasion: "Valentine",
    price: 12000,
    description: "A modest yet stylish dress perfect for Valentine’s Day.",
    image: "/products/female-dress.jpg",
  },
  {
    id: 3,
    name: "Kids Casual Outfit",
    category: "Kids",
    occasion: "Casual",
    price: 8000,
    description: "Comfortable and durable casual outfit for kids.",
    image: "/products/kids-outfit.jpg",
  },
  {
    id: 4,
    name: "Couples Traditional Set",
    category: "Couples",
    occasion: "Traditional",
    price: 20000,
    description: "Matching traditional attire for couples.",
    image: "/products/couples-traditional.jpg",
  },
];

interface PageProps {
  params: { id: string };
}

export default function ProductDetails({ params }: PageProps) {
  const id = Number(params.id);
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl p-6 text-center">
        <h1 className="mb-4 text-2xl font-bold">Product Not Found</h1>
        <Link href="/shop" className="text-blue-600 underline">
          Back to Shop
        </Link>
      </main>
    );
  }

  return (
    <>
      <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid gap-12 md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="rounded-lg object-cover"
        />

        <div>
          <h1 className="mb-4 text-4xl font-bold">{product.name}</h1>
          <p className="mb-2 text-gray-600 transition hover:text-[#d4af37]">Category: {product.category}</p>
          <p className="mb-2 text-gray-600 transition hover:text-[#d4af37]">Occasion: {product.occasion}</p>
          <p className="mb-6 text-lg font-semibold">₦{product.price.toLocaleString()}</p>
          <p className="mb-8 text-gray-700 transition hover:text-[#d4af37]">{product.description}</p>

          <button className="rounded bg-black px-6 py-3 text-white transition hover:bg-[#d4af37] hover:text-black">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="mt-12">
        <Link href="/shop" className="text-blue-600 underline">
          ← Back to Shop
        </Link>
      </div>
    </main>
    <Footer />
    </>
  );
}
