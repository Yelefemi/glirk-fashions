"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

type Product = {
  id: number;
  name: string;
  category: string;
  occasion: string;
  price: number;
  image: string;
};

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  const { addToCart } = useCart();

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      category: product.category,
      occasion: product.occasion,
      price: product.price,
      image: product.image,
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-black border-2 border-[#d4af37] rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto p-8" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-4xl font-bold text-white">{product.name}</h2>
          <button 
            type="button"
            onClick={onClose} 
            className="text-white text-2xl hover:text-[#d4af37] cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-96 object-cover rounded-lg mb-4" 
        />
        
        <div className="grid grid-cols-2 gap-4 mb-4 text-white">
          <div>
            <p className="text-gray-400 text-sm">Category</p>
            <p className="text-lg font-semibold text-[#d4af37]">{product.category}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Occasion</p>
            <p className="text-lg font-semibold text-[#d4af37]">{product.occasion}</p>
          </div>
        </div>
        
        <p className="text-3xl font-bold text-[#d4af37] mb-4">₦{product.price.toLocaleString()}</p>
        
        <p className="text-gray-300 mb-6">
          Premium fashion piece combining elegance and comfort. Perfect for any occasion, crafted with finest materials to ensure quality and durability.
        </p>
        
        <div className="flex gap-4">
          <button 
            type="button"
            onClick={handleAddToCart}
            className="flex-1 rounded bg-[#d4af37] text-black px-6 py-3 font-bold transition hover:bg-white cursor-pointer"
          >
            Add to Cart
          </button>
          <button 
            type="button"
            onClick={onClose} 
            className="flex-1 rounded border-2 border-[#d4af37] text-[#d4af37] px-6 py-3 font-bold transition hover:bg-[#d4af37] hover:text-black cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
