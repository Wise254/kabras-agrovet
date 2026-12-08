"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Sprout, Scale, Grid3X3 } from "lucide-react";

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState("fertilizer");

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-kabras-forest mb-2">Smart Farm Tools</h1>
        <p className="text-gray-600">Calculate your farm inputs accurately to maximize yields and reduce waste.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <div className="w-full md:w-64 shrink-0 space-y-2">
          <button onClick={() => setActiveTab("fertilizer")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "fertilizer" ? "bg-kabras-forest text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`}>
            <Sprout className="w-5 h-5" /> Fertilizer Calculator
          </button>
          <button onClick={() => setActiveTab("seed")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "seed" ? "bg-kabras-forest text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`}>
            <Calculator className="w-5 h-5" /> Seed Calculator
          </button>
          <button onClick={() => setActiveTab("land")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "land" ? "bg-kabras-forest text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`}>
            <Grid3X3 className="w-5 h-5" /> Land Area Converter
          </button>
          <button onClick={() => setActiveTab("population")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "population" ? "bg-kabras-forest text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`}>
            <Scale className="w-5 h-5" /> Plant Population
          </button>
        </div>

        {/* Calculator Area */}
        <div className="flex-1">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8"
          >
            {activeTab === "fertilizer" && <FertilizerCalculator />}
            {activeTab === "seed" && <SeedCalculator />}
            {activeTab === "land" && <LandConverter />}
            {activeTab === "population" && <PlantPopulationCalculator />}
          </motion.div>
        </div>

      </div>
    </div>
  );
}

// ==========================================
// 1. FERTILIZER CALCULATOR
// ==========================================
function FertilizerCalculator() {
  const [acres, setAcres] = useState<number | "">("");
  const [crop, setCrop] = useState("maize");
  
  const RATES: Record<string, { dap: number, can: number }> = {
    maize: { dap: 50, can: 50 },
    beans: { dap: 25, can: 0 },
    potatoes: { dap: 100, can: 50 }
  };

  const currentRate = RATES[crop] || RATES.maize;
  const totalDap = acres ? currentRate.dap * Number(acres) : 0;
  const totalCan = acres ? currentRate.can * Number(acres) : 0;

  return (
    <div>
      <h2 className="text-2xl font-bold text-kabras-forest mb-6 flex items-center gap-2">
        <Sprout className="w-6 h-6 text-kabras-emerald" /> Fertilizer Calculator
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Land Size (Acres)</label>
          <input type="number" min="0.1" step="0.1" value={acres} onChange={(e) => setAcres(e.target.value ? Number(e.target.value) : "")} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none" placeholder="e.g. 2.5" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Crop</label>
          <select value={crop} onChange={(e) => setCrop(e.target.value)} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none">
            <option value="maize">Maize</option>
            <option value="beans">Beans</option>
            <option value="potatoes">Potatoes</option>
          </select>
        </div>
      </div>
      <div className="bg-kabras-cream rounded-xl p-6 border border-kabras-forest/10">
        <h3 className="font-bold text-kabras-forest mb-4">Recommended Application</h3>
        {!acres ? (
          <p className="text-gray-500 text-sm">Enter your land size to see recommendations.</p>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">DAP (Planting Fertilizer)</span>
              <span className="font-bold text-kabras-emerald text-lg">{totalDap} kg</span>
            </div>
            {totalCan > 0 && (
              <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                <span className="font-medium">CAN (Top Dressing)</span>
                <span className="font-bold text-kabras-emerald text-lg">{totalCan} kg</span>
              </div>
            )}
            <p className="text-xs text-gray-500 mt-4">* Educational estimates. Always consult an agronomist.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 2. SEED CALCULATOR
// ==========================================
function SeedCalculator() {
  const [acres, setAcres] = useState<number | "">("");
  const [crop, setCrop] = useState("maize");
  
  // Seed rate in kg per acre
  const RATES: Record<string, number> = {
    maize: 10,
    beans: 25,
    potatoes: 400
  };

  const seedRate = RATES[crop] || 10;
  const totalSeed = acres ? seedRate * Number(acres) : 0;

  return (
    <div>
      <h2 className="text-2xl font-bold text-kabras-forest mb-6 flex items-center gap-2">
        <Calculator className="w-6 h-6 text-kabras-emerald" /> Seed Calculator
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Land Size (Acres)</label>
          <input type="number" min="0.1" step="0.1" value={acres} onChange={(e) => setAcres(e.target.value ? Number(e.target.value) : "")} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none" placeholder="e.g. 1.5" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Crop</label>
          <select value={crop} onChange={(e) => setCrop(e.target.value)} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none">
            <option value="maize">Maize</option>
            <option value="beans">Beans</option>
            <option value="potatoes">Potatoes</option>
          </select>
        </div>
      </div>
      <div className="bg-kabras-cream rounded-xl p-6 border border-kabras-forest/10">
        <h3 className="font-bold text-kabras-forest mb-4">Seed Required</h3>
        {!acres ? (
          <p className="text-gray-500 text-sm">Enter your land size to see recommendations.</p>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">Total Seed Needed</span>
              <span className="font-bold text-kabras-emerald text-lg">{totalSeed} kg</span>
            </div>
            <p className="text-xs text-gray-500 mt-4">* Assumes standard spacing and germination rates.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 3. LAND AREA CONVERTER
// ==========================================
function LandConverter() {
  const [value, setValue] = useState<number | "">("");
  const [unit, setUnit] = useState("acres");

  const conversionRates: Record<string, number> = {
    acres: 1,
    hectares: 2.47105,
    sqm: 4046.86
  };

  // Convert everything to acres first, then to the target
  const inAcres = value ? Number(value) / conversionRates[unit] : 0;

  return (
    <div>
      <h2 className="text-2xl font-bold text-kabras-forest mb-6 flex items-center gap-2">
        <Grid3X3 className="w-6 h-6 text-kabras-emerald" /> Land Area Converter
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Enter Area</label>
          <input type="number" min="0.1" step="0.1" value={value} onChange={(e) => setValue(e.target.value ? Number(e.target.value) : "")} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none" placeholder="e.g. 2" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none">
            <option value="acres">Acres</option>
            <option value="hectares">Hectares</option>
            <option value="sqm">Square Meters (m²)</option>
          </select>
        </div>
      </div>

      <div className="bg-kabras-cream rounded-xl p-6 border border-kabras-forest/10">
        <h3 className="font-bold text-kabras-forest mb-4">Equivalent Measurements</h3>
        {!value ? (
          <p className="text-gray-500 text-sm">Enter an area to see conversions.</p>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">Acres</span>
              <span className="font-bold text-kabras-emerald">{inAcres.toFixed(2)} acres</span>
            </div>
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">Hectares</span>
              <span className="font-bold text-kabras-emerald">{(inAcres / 2.47105).toFixed(3)} ha</span>
            </div>
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">Square Meters</span>
              <span className="font-bold text-kabras-emerald">{(inAcres * 4046.86).toFixed(0)} m²</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 4. PLANT POPULATION CALCULATOR
// ==========================================
function PlantPopulationCalculator() {
  const [area, setArea] = useState<number | "">("");
  const [spacing, setSpacing] = useState<number | "">(75); // cm
  const [rowSpacing, setRowSpacing] = useState<number | "">(25); // cm

  // 1 acre = 4046.86 square meters
  const areaInSqm = area ? Number(area) * 4046.86 : 0;
  const plantSpacingM = spacing ? Number(spacing) / 100 : 0;
  const rowSpacingM = rowSpacing ? Number(rowSpacing) / 100 : 0;

  const plantsPerSqm = plantSpacingM && rowSpacingM ? 1 / (plantSpacingM * rowSpacingM) : 0;
  const totalPlants = areaInSqm * plantsPerSqm;

  return (
    <div>
      <h2 className="text-2xl font-bold text-kabras-forest mb-6 flex items-center gap-2">
        <Scale className="w-6 h-6 text-kabras-emerald" /> Plant Population
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Land Size (Acres)</label>
          <input type="number" min="0.1" step="0.1" value={area} onChange={(e) => setArea(e.target.value ? Number(e.target.value) : "")} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none" placeholder="e.g. 1" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Plant Spacing (cm)</label>
          <input type="number" min="1" value={spacing} onChange={(e) => setSpacing(e.target.value ? Number(e.target.value) : "")} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none" placeholder="e.g. 75" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Row Spacing (cm)</label>
          <input type="number" min="1" value={rowSpacing} onChange={(e) => setRowSpacing(e.target.value ? Number(e.target.value) : "")} className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-kabras-emerald outline-none" placeholder="e.g. 25" />
        </div>
      </div>
      <div className="bg-kabras-cream rounded-xl p-6 border border-kabras-forest/10">
        <h3 className="font-bold text-kabras-forest mb-4">Estimated Population</h3>
        {!area || !spacing || !rowSpacing ? (
          <p className="text-gray-500 text-sm">Enter land size and spacing to see results.</p>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">Total Plants</span>
              <span className="font-bold text-kabras-emerald text-lg">{totalPlants.toLocaleString(undefined, { maximumFractionDigits: 0 })} plants</span>
            </div>
            <p className="text-xs text-gray-500 mt-4">* Assumes 100% germination and no gaps.</p>
          </div>
        )}
      </div>
    </div>
  );
}