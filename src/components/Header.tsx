"use client";

import Link from 'next/link'
import { ShoppingCart, User, LogOut, Sprout } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Header() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string } | null>(null);

  useEffect(() => {
    // Check if the user is logged in
    fetch("/api/auth/me")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Not logged in");
      })
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    // Clear the cookie by setting it to expire immediately
    document.cookie = "kabras_session=; Max-Age=0; path=/";
    setUser(null);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="bg-kabras-forest text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-kabras-lime">Kabras Agrovet</span>
          <span className="text-sm text-white/80 hidden md:inline">SmartFarm</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/shop" className="hover:text-kabras-lime transition-colors">Shop</Link>
          <Link href="/smartfarm" className="hover:text-kabras-lime transition-colors">SmartFarm AI</Link>
          <Link href="/tools" className="hover:text-kabras-lime transition-colors">Farm Tools</Link>
          <Link href="/scanner" className="hover:text-kabras-lime transition-colors">Health Scanner</Link>
          <Link href="/calendar" className="hover:text-kabras-lime transition-colors">Calendar</Link>
        </nav>

        {/* Cart & Account */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
            <ShoppingCart className="w-5 h-5" />
            <CartBadge />
          </Link>
          
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/my-farm" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-kabras-lime transition-colors">
                <div className="bg-kabras-lime text-kabras-forest p-1 rounded-full">
                  <User className="w-3 h-3" />
                </div>
                {user.name.split(" ")[0]} {/* Show first name only */}
              </Link>
              <button onClick={handleLogout} className="p-2 hover:bg-white/10 rounded-full text-red-300 hover:text-red-400 transition-colors" title="Sign Out">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link href="/login" className="text-sm font-medium bg-kabras-lime text-kabras-forest px-4 py-2 rounded-lg hover:bg-white transition-colors">
              Sign In
            </Link>
          )}
        </div>

      </div>
    </header>
  )
}

function CartBadge() {
  const items = useCartStore((state: any) => state.items)
  const count = items.reduce((total: number, item: any) => total + item.quantity, 0)

  if (count === 0) return null

  return (
    <span className="absolute top-0 right-0 bg-kabras-emerald text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
      {count}
    </span>
  )
}