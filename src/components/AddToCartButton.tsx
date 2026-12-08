"use client";

import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: any }) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button 
      onClick={handleAdd}
      className={`p-2 rounded-lg transition-colors ${
        added ? 'bg-kabras-emerald text-white' : 'bg-kabras-forest text-white hover:bg-kabras-emerald'
      }`}
    >
      {added ? <span className="text-xs font-bold">Added!</span> : <ShoppingCart className="w-4 h-4" />}
    </button>
  );
}