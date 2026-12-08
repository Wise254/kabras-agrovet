"use client";

import { useState, useRef } from "react";
import { Camera, Upload, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react";

export default function ScannerPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("");
  const [cropName, setCropName] = useState("maize");
  const [symptoms, setSymptoms] = useState("");
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setMimeType(file.type);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImagePreview(base64String);
      // Remove the data:image/jpeg;base64, prefix for the API
      setImageBase64(base64String.split(",")[1]);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageBase64) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mimeType, cropName, symptoms }),
      });

      const data = await res.json();

      if (res.ok) {
        setResult(data.analysis);
      } else {
        setError(data.error || "Failed to analyze image.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-kabras-forest mb-2">Farm Health Scanner</h1>
        <p className="text-gray-600">Upload a photo of a sick crop for instant AI diagnosis.</p>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6">{error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Image Upload Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Crop Photo</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors overflow-hidden relative"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Crop preview" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <Camera className="w-10 h-10 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500 font-medium">Click to take or upload photo</p>
                  </>
                )}
              </div>
              <input type="file" accept="image/*" ref={fileInputRef} onChange={handleImageUpload} className="hidden" />
            </div>

            {/* Details Area */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">What crop is this?</label>
                <select value={cropName} onChange={(e) => setCropName(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald">
                  <option value="maize">Maize</option>
                  <option value="beans">Beans</option>
                  <option value="kale">Kale (Sukuma Wiki)</option>
                  <option value="tomato">Tomato</option>
                  <option value="potato">Potato</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Symptoms (Optional)</label>
                <textarea 
                  value={symptoms} 
                  onChange={(e) => setSymptoms(e.target.value)} 
                  className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald h-28" 
                  placeholder="e.g. Yellow spots on leaves, wilting stems..."
                />
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !imageBase64}
            className="w-full bg-kabras-forest text-white py-4 rounded-xl font-bold text-lg hover:bg-kabras-emerald transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? "Analyzing Image..." : "Analyze Crop Health"}
            {!isLoading && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>
      ) : (
        /* Results Area */
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-kabras-forest p-6 text-white flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-kabras-lime" />
            <div>
              <h2 className="text-xl font-bold">Analysis Complete</h2>
              <p className="text-sm text-white/80">Crop identified: {result.cropIdentified}</p>
            </div>
          </div>
          
          <div className="p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Visible Symptoms</h3>
                <p className="text-gray-800 bg-gray-50 p-4 rounded-lg">{result.visibleSymptoms}</p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Possible Causes</h3>
                <p className="text-gray-800 bg-gray-50 p-4 rounded-lg">{result.possibleCauses}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Confidence Level: <span className="text-kabras-emerald">{result.confidenceLevel}</span></h3>
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Recommended Next Steps</h3>
              <ul className="space-y-2">
                {result.nextSteps.map((step: string, i: number) => (
                  <li key={i} className="flex gap-3 text-gray-800">
                    <span className="font-bold text-kabras-emerald">{i + 1}.</span> {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl flex gap-3 text-yellow-800 text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <p>{result.disclaimer}</p>
            </div>
          </div>
          
          <div className="p-6 bg-gray-50 border-t flex justify-center">
            <button onClick={() => { setResult(null); setImagePreview(null); setImageBase64(null); }} className="text-kabras-forest font-semibold hover:underline">
              Scan another crop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}