"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";

// 1. Define the Zod Validation Schema
const checkoutSchema = z.object({
  phoneNumber: z.string().regex(/^(?:\+254|0)[17]\d{8}$/, "Invalid Kenyan phone number (e.g., 0712345678)"),
  county: z.string().min(2, "County is required"),
  deliveryAddress: z.string().min(5, "Please provide a specific delivery address"),
  notes: z.string().optional(),
});

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((state: any) => state.items);
  const clearCart = useCartStore((state: any) => state.clearCart);

  const [formData, setFormData] = useState({
    phoneNumber: "",
    county: "",
    deliveryAddress: "",
    notes: "",
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = items.reduce((total: number, item: any) => total + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 300 : 0;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-kabras-forest mb-4">Your Cart is Empty</h1>
        <Link href="/shop" className="text-kabras-emerald hover:underline">Return to Shop</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // 2. Validate form data with Zod
    const result = checkoutSchema.safeParse(formData);
    
    if (!result.success) {
      const formattedErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        formattedErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(formattedErrors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: items.map((item: any) => ({
            id: item.id,
            quantity: item.quantity,
            price: item.price
          })),
          totalAmount: total,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        clearCart();
        router.push(`/checkout/success?orderId=${data.orderId}`); 
      } else {
        alert("Failed to create order. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-kabras-forest mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Form Side */}
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-kabras-forest border-b pb-4 mb-4">Delivery Details</h2>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number (M-Pesa)</label>
            <input 
              type="text" 
              placeholder="e.g. 0712345678"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none"
            />
            {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">County</label>
            <input 
              type="text" 
              placeholder="e.g. Kakamega"
              value={formData.county}
              onChange={(e) => setFormData({...formData, county: e.target.value})}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none"
            />
            {errors.county && <p className="text-red-500 text-sm mt-1">{errors.county}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
            <input 
              type="text" 
              placeholder="e.g. Moi Avenue, near Post Office"
              value={formData.deliveryAddress}
              onChange={(e) => setFormData({...formData, deliveryAddress: e.target.value})}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none"
            />
            {errors.deliveryAddress && <p className="text-red-500 text-sm mt-1">{errors.deliveryAddress}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order Notes (Optional)</label>
            <textarea 
              placeholder="Any specific instructions for the driver?"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none h-24"
            />
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-kabras-forest text-white py-4 rounded-lg font-bold text-lg hover:bg-kabras-emerald transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Processing..." : `Pay KES ${total.toLocaleString()} via M-Pesa`}
          </button>
        </form>

        {/* Summary Side */}
        <div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-kabras-forest mb-6">Your Order</h2>
            
            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
              {items.map((item: any) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-gray-800">KES {(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>KES {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>KES {deliveryFee.toLocaleString()}</span>
              </div>
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg text-kabras-forest">
              <span>Total</span>
              <span>KES {total.toLocaleString()}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}