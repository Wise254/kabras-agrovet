export const dynamic = 'force-dynamic';

import prisma from "@/lib/prisma";
import Link from "next/link";
import { CheckCircle, Package, MapPin, Phone, ArrowRight } from "lucide-react";


export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;

  if (!orderId) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-500">Order ID missing</h1>
        <Link href="/shop" className="text-kabras-forest hover:underline mt-4 block">Return to Shop</Link>
      </div>
    );
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: { product: true }
      }
    }
  });

  if (!order) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-red-500">Order not found</h1>
        <Link href="/shop" className="text-kabras-forest hover:underline mt-4 block">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-kabras-emerald/10 rounded-full mb-6">
          <CheckCircle className="w-10 h-10 text-kabras-emerald" />
        </div>
        <h1 className="text-3xl font-bold text-kabras-forest mb-2">Order Received!</h1>
        <p className="text-gray-600">
          Thank you for shopping with Kabras Agrovet. Your order <span className="font-bold text-kabras-forest">#{order.id.slice(-6).toUpperCase()}</span> has been placed.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="bg-kabras-cream p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="text-2xl font-bold text-kabras-forest">KES {order.totalAmount.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Status</p>
            <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full mt-1">
              {order.paymentStatus}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <h2 className="font-bold text-gray-800 border-b pb-2">Order Details</h2>
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <div>
                <p className="font-medium text-gray-800">{item.product.name}</p>
                <p className="text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="font-medium">KES {(item.price * item.quantity).toLocaleString()}</p>
            </div>
          ))}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-kabras-emerald mt-0.5" />
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase">Phone</p>
              <p className="text-sm font-medium">{order.phoneNumber}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-kabras-emerald mt-0.5" />
            <div>
              <p className="text-xs text-gray-500 font-semibold uppercase">Delivery</p>
              <p className="text-sm font-medium">{order.county}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link href="/shop" className="inline-flex items-center gap-2 text-kabras-forest font-semibold hover:text-kabras-emerald transition-colors">
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}