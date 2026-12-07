"use client";

import { motion } from "framer-motion";

export default function StyleguidePage() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      <header>
        <h1 className="text-4xl mb-2 text-kabras-forest">Kabras Agrovet — Brand Styleguide</h1>
        <p className="text-kabras-charcoal">Smarter Farming. Better Yields. Stronger Futures.</p>
      </header>

      {/* Colours */}
      <section>
        <h2 className="text-2xl mb-4 border-b pb-2">Brand Colours</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg bg-kabras-forest text-white shadow-sm">Forest Green</div>
          <div className="p-4 rounded-lg bg-kabras-emerald text-white shadow-sm">Emerald Green</div>
          <div className="p-4 rounded-lg bg-kabras-lime text-kabras-forest shadow-sm">Lime Green</div>
          <div className="p-4 rounded-lg bg-kabras-earth text-white shadow-sm">Earth Brown</div>
          <div className="p-4 rounded-lg bg-white text-kabras-charcoal shadow-sm border">White</div>
          <div className="p-4 rounded-lg bg-kabras-cream text-kabras-charcoal shadow-sm border">Cream</div>
          <div className="p-4 rounded-lg bg-kabras-charcoal text-white shadow-sm">Charcoal</div>
        </div>
      </section>

      {/* Typography */}
      <section>
        <h2 className="text-2xl mb-4 border-b pb-2">Typography</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Manrope (Headings)</p>
            <h1 className="text-4xl">Heading 1 — The quick brown fox</h1>
            <h2 className="text-3xl">Heading 2 — The quick brown fox</h2>
            <h3 className="text-2xl">Heading 3 — The quick brown fox</h3>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Inter (Body)</p>
            <p className="text-base max-w-2xl">
              Body text — Kabras Agrovet is a premium agricultural technology company. We serve Kenyan farmers as a digital farming companion. Ask an AI a question, scan a sick crop, calculate inputs, and plan a season.
            </p>
          </div>
        </div>
      </section>

      {/* UI Elements */}
      <section>
        <h2 className="text-2xl mb-4 border-b pb-2">UI Elements</h2>
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Product Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="h-40 bg-gray-200"></div>
            <div className="p-4">
              <p className="text-xs text-kabras-emerald font-semibold mb-1 uppercase tracking-wider">Seeds</p>
              <h3 className="font-bold text-lg mb-1">Hybrid Maize Seed (DK 8031)</h3>
              <p className="text-sm text-gray-500 mb-4">10kg Bag</p>
              <div className="flex justify-between items-center">
                <span className="font-bold text-kabras-forest">KES 3,500</span>
                <button className="bg-kabras-forest text-white px-4 py-2 rounded-lg text-sm hover:bg-kabras-emerald transition-colors">
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>

          {/* AI Chat Bubble */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col gap-4"
          >
            <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none w-4/5">
              <p className="text-sm">How much fertilizer do I need for 2 acres of maize?</p>
            </div>
            <div className="bg-kabras-forest text-white p-3 rounded-lg rounded-tr-none w-5/6 self-end">
              <p className="text-sm">For 2 acres of maize, you typically need about 100kg of DAP at planting...</p>
            </div>
          </motion.div>

          {/* Calculator Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
          >
            <h3 className="font-bold mb-4">Fertilizer Calculator</h3>
            <div className="space-y-3 mb-4">
              <div>
                <label className="text-xs text-gray-500">Acres</label>
                <input type="number" className="w-full border rounded p-2 text-sm" placeholder="2" />
              </div>
              <div>
                <label className="text-xs text-gray-500">Crop</label>
                <select className="w-full border rounded p-2 text-sm">
                  <option>Maize</option>
                </select>
              </div>
            </div>
            <div className="bg-kabras-cream p-3 rounded text-center">
              <p className="text-xs text-gray-500">Estimated Requirement</p>
              <p className="font-bold text-kabras-emerald text-xl">100 kg</p>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}