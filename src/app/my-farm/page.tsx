"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sprout, MapPin, Maximize, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Farm = {
  id: string;
  name: string;
  size: number;
  sizeUnit: string;
  county: string;
  crops: any[];
  livestock: any[];
};

export default function MyFarmPage() {
  const router = useRouter();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({ name: "", size: "", county: "" });
  const [error, setError] = useState("");

  const fetchFarms = async () => {
    try {
      const res = await fetch("/api/farms");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      if (data.farms) setFarms(data.farms);
    } catch (error) {
      console.error("Failed to fetch farms");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFarms();
  }, []);

  const handleCreateFarm = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/farms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          size: Number(formData.size),
          county: formData.county,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setIsModalOpen(false);
        setFormData({ name: "", size: "", county: "" });
        fetchFarms(); // Refresh the list
      } else {
        setError(data.error || "Failed to create farm");
      }
    } catch (err) {
      setError("Something went wrong");
    }
  };

  if (isLoading) {
    return <div className="text-center py-20 text-kabras-forest">Loading your farm data...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-kabras-forest mb-2">My Farm Dashboard</h1>
          <p className="text-gray-600">Manage your land, crops, and livestock.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-kabras-forest text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-kabras-emerald transition-colors"
        >
          <Plus className="w-5 h-5" /> Add Farm
        </button>
      </div>

      {farms.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-kabras-cream rounded-full mb-4">
            <Sprout className="w-8 h-8 text-kabras-forest" />
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">No farms yet</h2>
          <p className="text-gray-500 mb-6">Create your first farm to start tracking your crops and expenses.</p>
          <button onClick={() => setIsModalOpen(true)} className="text-kabras-emerald font-semibold hover:underline">
            + Add your first farm
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {farms.map((farm) => (
            <motion.div 
              key={farm.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="h-24 bg-kabras-forest relative">
                <div className="absolute -bottom-6 left-6 bg-white p-3 rounded-xl shadow-sm">
                  <Sprout className="w-6 h-6 text-kabras-emerald" />
                </div>
              </div>
              <div className="p-6 pt-10">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{farm.name}</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" /> {farm.county} County
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize className="w-4 h-4 text-gray-400" /> {farm.size} {farm.sizeUnit}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-50 flex gap-4 text-xs font-semibold text-gray-500">
                  <span>{farm.crops.length} Crops</span>
                  <span>{farm.livestock.length} Livestock</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Farm Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="flex justify-between items-center p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-kabras-forest">Add New Farm</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleCreateFarm} className="p-6 space-y-4">
                {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Farm Name</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald" placeholder="e.g. Kabras Main Farm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Size (Acres)</label>
                    <input type="number" step="0.1" required value={formData.size} onChange={(e) => setFormData({...formData, size: e.target.value})} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald" placeholder="e.g. 5" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">County</label>
                    <input type="text" required value={formData.county} onChange={(e) => setFormData({...formData, county: e.target.value})} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald" placeholder="e.g. Kakamega" />
                  </div>
                </div>
                
                <button type="submit" className="w-full bg-kabras-forest text-white py-3 rounded-lg font-bold hover:bg-kabras-emerald transition-colors mt-2">
                  Save Farm
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}