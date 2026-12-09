"use client";

import Link from "next/link";
import { ShoppingCart, User, LogOut, Menu, X } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/smartfarm", label: "SmartFarm AI" },
  { href: "/tools", label: "Farm Tools" },
  { href: "/scanner", label: "Health Scanner" },
  { href: "/calendar", label: "Calendar" },
];

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Not logged in");
      })
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    document.cookie = "kabras_session=; Max-Age=0; path=/";
    setUser(null);
    router.push("/");
    router.refresh();
  };

  return (
    <motion.header
      initial={false}
      animate={{
        backgroundColor: scrolled
          ? "rgba(26, 61, 43, 0.98)"
          : "rgba(26, 61, 43, 1)",
        boxShadow: scrolled
          ? "0 4px 20px rgba(0,0,0,0.12)"
          : "0 1px 3px rgba(0,0,0,0.08)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="text-white sticky top-0 z-50 backdrop-blur-md"
    >
      <motion.div
        animate={{ height: scrolled ? 60 : 72 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 flex items-center justify-between"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold text-kabras-lime"
          >
            Kabras Agrovet
          </motion.span>
          <span className="text-sm text-white/80 hidden md:inline">
            SmartFarm
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.3 }}
            >
              <Link
                href={link.href}
                className="relative py-2 hover:text-kabras-lime transition-colors group"
              >
                {link.label}
                <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-kabras-lime scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Cart & Account */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/cart"
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <CartBadge />
          </Link>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/my-farm"
                className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-kabras-lime transition-colors"
              >
                <div className="bg-kabras-lime text-kabras-forest p-1 rounded-full">
                  <User className="w-3 h-3" />
                </div>
                {user.name.split(" ")[0]}
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-white/10 rounded-full text-red-300 hover:text-red-400 transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium bg-kabras-lime text-kabras-forest px-4 py-2 rounded-lg hover:bg-white transition-colors hidden sm:inline-block"
            >
              Sign In
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile drawer */}
      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="md:hidden overflow-hidden bg-kabras-forest border-t border-white/10"
      >
        <nav className="flex flex-col px-4 pb-5 pt-2 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-white/90 hover:text-kabras-lime border-b border-white/10 text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
          {!user && (
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-3 text-center text-sm font-bold bg-kabras-lime text-kabras-forest px-4 py-2.5 rounded-lg"
            >
              Sign In
            </Link>
          )}
        </nav>
      </motion.div>
    </motion.header>
  );
}

function CartBadge() {
  const items = useCartStore((state: any) => state.items);
  const count = items.reduce(
    (total: number, item: any) => total + item.quantity,
    0
  );

  if (count === 0) return null;

  return (
    <span className="absolute top-0 right-0 bg-kabras-emerald text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
      {count}
    </span>
  );
}