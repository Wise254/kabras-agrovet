"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirect based on role
        if (data.role === "ADMIN") {
          router.push("/admin");
        } else {
          router.push("/my-farm");
        }
        router.refresh(); // Refresh to update header state
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Failed to connect to the server");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-kabras-cream rounded-full mb-4">
            <LogIn className="w-6 h-6 text-kabras-forest" />
          </div>
          <h1 className="text-2xl font-bold text-kabras-forest">Welcome Back</h1>
          <p className="text-sm text-gray-500 mt-2">Sign in to manage your farm and orders</p>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none"
              placeholder="e.g. john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none"
              placeholder="Your password"
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full bg-kabras-forest text-white py-3 rounded-lg font-bold hover:bg-kabras-emerald transition-colors disabled:opacity-50 mt-4"
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account? <Link href="/register" className="text-kabras-emerald hover:underline font-medium">Register</Link>
        </p>
      </div>
    </div>
  );
}