"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Leaf, MessageCircle } from "lucide-react";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All Products" },
      { href: "/shop?category=seeds", label: "Seeds" },
      { href: "/shop?category=fertilizers", label: "Fertilizers" },
      { href: "/shop?category=pesticides", label: "Pesticides" },
      { href: "/shop?category=animal-feed", label: "Animal Feed" },
    ],
  },
  {
    title: "SmartFarm AI",
    links: [
      { href: "/scanner", label: "Crop & Pest Scanner" },
      { href: "/smartfarm", label: "Ask Kabras AI" },
      { href: "/tools", label: "Farm Calculators" },
      { href: "/calendar", label: "Planting Calendar" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/cart", label: "My Cart" },
      { href: "/my-farm", label: "My Farm" },
      { href: "/login", label: "Sign In" },
      { href: "/register", label: "Create Account" },
    ],
  },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-kabras-forest text-white/90 mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="w-6 h-6 text-kabras-lime" />
            <div className="leading-none">
              <p className="font-extrabold text-white text-lg">
                Kabras Agrovet
              </p>
              <p className="text-[10px] uppercase tracking-widest text-kabras-lime/90">
                SmartFarm Solutions
              </p>
            </div>
          </div>
          <p className="text-sm text-white/70 max-w-sm leading-relaxed">
            Your trusted agrovet in Malava, Kakamega County. Farm inputs,
            animal health products, and AI-powered farming advice for
            smallholder and commercial farmers across Western Kenya.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-kabras-lime mt-0.5 shrink-0" />
              <span>
                Malava Shopping Centre, Webuye–Kakamega Road,
                <br /> Malava, Kakamega County, Kenya
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-kabras-lime shrink-0" />
              {/* REPLACE with your real phone */}
              <a href="tel:+254 722 348158" className="hover:text-white">
                +254 722 348158
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 text-kabras-lime shrink-0" />
              {/* REPLACE with your real WhatsApp */}
              <a
                href="https://wa.me/+254 722 348158"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp Orders
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-kabras-lime shrink-0" />
              {/* REPLACE with your real email */}
              <a
                href="mailto:info@kabrasagrovet.co.ke"
                className="hover:text-white"
              >
                info@kabrasagrovet.co.ke
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-kabras-lime mt-0.5 shrink-0" />
              <span>
                Mon–Sat: 7:00 AM – 7:00 PM
                <br /> Sunday: 9:00 AM – 2:00 PM
              </span>
            </li>
          </ul>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              {col.title}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-kabras-lime transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} Kabras Agrovet. All rights reserved.
          </p>
          <p>Malava · Kakamega County · Kenya</p>
        </div>
      </div>
    </motion.footer>
  );
}