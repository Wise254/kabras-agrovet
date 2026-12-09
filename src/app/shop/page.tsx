export const dynamic = "force-dynamic";

import Link from "next/link";
import { Phone, MessageCircle, Mail, PackageOpen } from "lucide-react";
import prisma from "@/lib/prisma";
import AddToCartButton from "@/components/AddToCartButton";

const CONTACT_PHONE = "+254722348158";
const CONTACT_PHONE_DISPLAY = "+254 722 348 158";
const CONTACT_WHATSAPP = "254722348158"; // wa.me format — no +, no spaces

export default async function ShopPage() {
  // Query stays live so the Prisma/Neon path stays validated and
  // products render automatically once you re-enable the grid below.
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* ── INQUIRY NOTICE ───────────────────────────────────── */}
      <div className="mb-8 rounded-2xl border border-kabras-sun/40 bg-kabras-sun/10 p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="font-bold text-kabras-forest text-lg">
              Our online shop is being updated
            </p>
            <p className="text-sm text-gray-700 mt-1">
              Prices and products are being revised and may change. To confirm
              current stock or place an order now, reach us directly — we'll
              serve you right away.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={`https://wa.me/${CONTACT_WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-kabras-emerald text-white text-sm font-semibold hover:bg-kabras-forest transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-kabras-forest/20 text-kabras-forest text-sm font-semibold hover:border-kabras-forest transition-colors"
            >
              <Phone className="w-4 h-4" /> Call
            </a>
          </div>
        </div>
      </div>

      {/* ── HEADING ──────────────────────────────────────────── */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-kabras-forest mb-2">
          Agrovet Shop
        </h1>
        <p className="text-gray-600">
          Premium seeds, fertilizers, and farm inputs delivered to your farm.
        </p>
      </div>

      {/* ── COMING SOON (grid hidden until restock) ──────────── */}
      {products.length === 0 || true ? (
        // The `|| true` keeps the empty state pinned until you delete this
        // whole conditional and restore the grid below. When ready to go live,
        // remove this entire block AND the `|| true` — the grid will appear.
        <div className="rounded-3xl bg-kabras-cream/70 border border-gray-200 py-16 md:py-24 px-6 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
            <PackageOpen className="w-10 h-10 text-kabras-emerald" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-kabras-forest mb-3">
            Restocking soon
          </h2>
          <p className="text-gray-600 max-w-md mx-auto mb-8">
            We're updating our catalogue with fresh stock and new prices. Call
            or WhatsApp us in the meantime — our team at Malava will confirm
            availability and deliver.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${CONTACT_WHATSAPP}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-kabras-forest text-white font-semibold hover:bg-kabras-emerald transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
            <a
              href={`tel:${CONTACT_PHONE}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-kabras-forest/10 text-kabras-forest font-semibold hover:border-kabras-forest transition-colors"
            >
              <Phone className="w-5 h-5" /> {CONTACT_PHONE_DISPLAY}
            </a>
            <a
              href="mailto:info@kabrasagrovet.co.ke"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-kabras-forest/10 text-kabras-forest font-semibold hover:border-kabras-forest transition-colors"
            >
              <Mail className="w-5 h-5" /> Email
            </a>
          </div>
          <p className="mt-8 text-sm text-gray-500">
            Visit us at{" "}
            <Link
              href="/"
              className="text-kabras-emerald font-semibold hover:underline"
            >
              Malava Shopping Centre, Kakamega
            </Link>{" "}
            · Mon–Sat 7am–7pm
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
            >
              <div className="h-40 bg-kabras-cream flex items-center justify-center relative">
                <span className="text-4xl text-gray-300">🌱</span>
              </div>
              <div className="p-4">
                <p className="text-xs text-kabras-emerald font-semibold mb-1 uppercase tracking-wider">
                  {product.category.name}
                </p>
                <h3
                  className="font-bold text-gray-800 mb-1 line-clamp-1"
                  title={product.name}
                >
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  In Stock: {product.stock}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-bold text-kabras-forest">
                    KES {product.price.toLocaleString()}
                  </span>
                  <AddToCartButton product={product} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}