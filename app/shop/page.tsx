"use client";

import { useState } from "react";
import ProductModal from "@/components/ProductModal";

type Product = {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  image: string;
};

const mockProducts: Product[] = [
  { id: 1, name: "Elegant Male Suit", category: "Male", occasion: "Wedding", price: 15000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 2, name: "Modest Female Dress", category: "Female", occasion: "Valentine", price: 12000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 3, name: "Kids Casual Outfit", category: "Kids", occasion: "Casual", price: 8000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 4, name: "Couples Traditional Set", category: "Couples", occasion: "Traditional", price: 20000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 5, name: "Corporate Blue Blazer", category: "Male", occasion: "Corporate", price: 18000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 6, name: "Bridal Shower Gown", category: "Female", occasion: "Bridal Shower", price: 22000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 7, name: "Party Kids Set", category: "Kids", occasion: "Party", price: 9000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 8, name: "Engagement Couples Wear", category: "Couples", occasion: "Engagement", price: 25000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 9, name: "Evening Male Tuxedo", category: "Male", occasion: "Evening", price: 20000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 10, name: "Cocktail Female Dress", category: "Female", occasion: "Cocktail", price: 14000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 11, name: "Birthday Kids Outfit", category: "Kids", occasion: "Birthday", price: 8500, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 12, name: "Anniversary Couples Set", category: "Couples", occasion: "Anniversary", price: 19000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 13, name: "Beach Male Shirt", category: "Male", occasion: "Beach", price: 7000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 14, name: "Summer Female Dress", category: "Female", occasion: "Summer", price: 11000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 15, name: "School Kids Uniform", category: "Kids", occasion: "School", price: 6500, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 16, name: "Festive Couples Outfit", category: "Couples", occasion: "Festive", price: 21000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 17, name: "Black Tie Male", category: "Male", occasion: "Black Tie", price: 22000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 18, name: "Garden Party Female", category: "Female", occasion: "Garden Party", price: 13000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 19, name: "Sports Kids Wear", category: "Kids", occasion: "Sports", price: 7500, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
  { id: 20, name: "Date Night Couples", category: "Couples", occasion: "Date Night", price: 16000, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=600&fit=crop" },
];

export default function Shop() {
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [occasionFilter, setOccasionFilter] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = mockProducts.filter((product) => {
    if (categoryFilter && product.category !== categoryFilter) return false;
    if (occasionFilter && product.occasion !== occasionFilter) return false;
    return true;
  });

  const categories = ["Male", "Female", "Kids", "Couples"];
  const occasions = ["Wedding", "Corporate", "Bridal Shower", "Valentine", "Traditional", "Casual", "Party", "Engagement", "Evening", "Cocktail", "Birthday", "Anniversary", "Beach", "Summer", "School", "Festive", "Black Tie", "Garden Party", "Sports", "Date Night"];

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold text-white">Shop Our Collection</h1>

      <div className="mb-8 flex flex-wrap gap-6">
        <div>
          <label className="block mb-2 font-semibold text-white">Category</label>
          <select
            value={categoryFilter || ""}
            onChange={(e) => setCategoryFilter(e.target.value || null)}
            className="rounded border border-gray-300 px-4 py-2 text-white bg-black font-medium transition hover:border-[#d4af37] focus:outline-none focus:border-[#d4af37]"
          >
            <option value="" className="text-white bg-black">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat} className="text-white bg-black">{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-semibold text-white">Occasion</label>
          <select
            value={occasionFilter || ""}
            onChange={(e) => setOccasionFilter(e.target.value || null)}
            className="rounded border border-gray-300 px-4 py-2 text-white bg-black font-medium transition hover:border-[#d4af37] focus:outline-none focus:border-[#d4af37]"
          >
            <option value="" className="text-white bg-black">All</option>
            {occasions.map((occ) => (
              <option key={occ} value={occ} className="text-white bg-black">{occ}</option>
            ))}
          </select>
        </div>

        {(categoryFilter || occasionFilter) && (
          <button
            onClick={() => { setCategoryFilter(null); setOccasionFilter(null); }}
            className="ml-auto rounded bg-black text-white px-6 py-2 font-medium transition hover:bg-[#d4af37] hover:text-black"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.length ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="group relative rounded-lg border border-gray-200 p-4 shadow-sm transition duration-300 hover:shadow-lg hover:border-[#d4af37] overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              <img src={product.image} alt={product.name} className="mb-4 h-48 w-full object-cover rounded transition group-hover:scale-105 duration-300" />
              <h3 className="mb-2 text-lg font-semibold text-white transition group-hover:text-[#d4af37] duration-300">{product.name}</h3>
              <p className="mb-1 text-sm text-gray-600 transition group-hover:text-[#d4af37] duration-300">{product.category}</p>
              <p className="mb-3 text-sm text-gray-600 transition group-hover:text-[#d4af37] duration-300">{product.occasion}</p>
              <p className="font-bold text-white transition group-hover:text-[#d4af37] duration-300">₦{product.price.toLocaleString()}</p>
              <button type="button" onClick={() => setSelectedProduct(product)} className="mt-4 w-full rounded bg-[#d4af37] text-black px-4 py-2 font-bold transition duration-300 hover:bg-white cursor-pointer">View Details</button>
            </div>
          ))
        ) : (
          <p className="text-white">No products found for selected filters.</p>
        )}
      </div>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </main>
  );
}
