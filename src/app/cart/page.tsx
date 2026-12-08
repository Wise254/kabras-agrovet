"use client";

import { useCartStore } from "@/lib/store";
import Link from "next/link";
import { Trash2, ArrowRight, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const items = useCartStore((state: any) => state.items);
  const removeItem = useCartStore((state: any) => state.removeItem);
  const clearCart = useCartStore((state: any) => state.clearCart);

  const subtotal = items.reduce((total: number, item: any) => total + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 300 : 0; // Placeholder delivery fee
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-kabras-forest mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added any farm inputs yet.</p>
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 bg-kabras-forest text-white px-6 py-3 rounded-lg hover:bg-kabras-emerald transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-kabras-forest mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item: any) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-kabras-cream rounded-lg flex items-center justify-center text-2xl">
                  🌱
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-sm text-gray-500">KES {item.price.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-gray-50 border rounded-lg px-3 py-1">
                  <span className="text-sm font-medium text-gray-600">Qty:</span>
                  <span className="font-bold">{item.quantity}</span>
                </div>
                <div className="font-bold text-kabras-forest w-24 text-right">
                  KES {(item.price * item.quantity).toLocaleString()}
                </div>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

          <button 
            onClick={clearCart}
            className="text-sm text-red-500 hover:underline mt-4"
          >
            Clear entire cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit sticky top-24">
          <h2 className="text-xl font-bold text-kabras-forest mb-6">Order Summary</h2>
          
          <div className="space-y-3 mb-6 border-b pb-6">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>KES {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Estimated Delivery</span>
              <span>KES {deliveryFee.toLocaleString()}</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Delivery fees are placeholders and will be calculated by admin later.</p>
          </div>

          <div className="flex justify-between font-bold text-lg text-kabras-forest mb-6">
            <span>Total</span>
            <span>KES {total.toLocaleString()}</span>
          </div>

          <Link href="/checkout" className="w-full bg-kabras-forest text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-kabras-emerald transition-colors">
            Proceed to Checkout <ArrowRight className="w-5 h-5" />
          </Link>

          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
            <ShieldCheck className="w-4 h-4 text-kabras-emerald" />
            <span>Secure checkout via M-Pesa</span>
          </div>
        </div>

      </div>
    </div>
  );
}