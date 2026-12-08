"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Sprout, CheckCircle2, Clock } from "lucide-react";
import { motion } from "framer-motion";

type ScheduleEvent = {
  id: string;
  title: string;
  daysAfterPlanting: number;
  description: string;
  date?: string;
};

export default function CalendarPage() {
  const [crop, setCrop] = useState("maize");
  const [plantingDate, setPlantingDate] = useState("");
  const [schedule, setSchedule] = useState<ScheduleEvent[] | null>(null);

  // Placeholder crop templates (Admin editable later)
  const TEMPLATES: Record<string, Omit<ScheduleEvent, 'date'>[]> = {
    maize: [
      { id: "1", title: "Land Preparation", daysAfterPlanting: -14, description: "Plough and harrow the land. Remove weeds and add organic manure." },
      { id: "2", title: "Planting", daysAfterPlanting: 0, description: "Plant seeds at 75cm x 25cm spacing. Apply DAP fertilizer." },
      { id: "3", title: "Top Dressing", daysAfterPlanting: 21, description: "Apply CAN fertilizer. Ensure soil is moist." },
      { id: "4", title: "Weeding", daysAfterPlanting: 28, description: "First weeding. Ensure crop is not competing for nutrients." },
      { id: "5", title: "Pest Monitoring", daysAfterPlanting: 45, description: "Check for Fall Armyworm. Consult Kabras Agrovet if spotted." },
      { id: "6", title: "Harvest", daysAfterPlanting: 90, description: "Harvest when cobs are dry and kernels are hard." },
    ],
    beans: [
      { id: "1", title: "Land Preparation", daysAfterPlanting: -7, description: "Prepare a fine seedbed." },
      { id: "2", title: "Planting", daysAfterPlanting: 0, description: "Plant seeds at 50cm x 15cm spacing. Apply DAP." },
      { id: "3", title: "Weeding", daysAfterPlanting: 21, description: "Remove weeds early to prevent competition." },
      { id: "4", title: "Pest Monitoring", daysAfterPlanting: 35, description: "Watch out for bean flies and aphids." },
      { id: "5", title: "Harvest", daysAfterPlanting: 75, description: "Harvest when pods turn yellow and dry." },
    ],
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantingDate) return;

    const template = TEMPLATES[crop] || TEMPLATES.maize;
    const baseDate = new Date(plantingDate);

    const generatedSchedule = template.map(event => {
      const eventDate = new Date(baseDate);
      eventDate.setDate(eventDate.getDate() + event.daysAfterPlanting);
      return {
        ...event,
        date: eventDate.toLocaleDateString("en-KE", { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })
      };
    });

    // Sort by date
    generatedSchedule.sort((a, b) => a.daysAfterPlanting - b.daysAfterPlanting);
    setSchedule(generatedSchedule);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-kabras-forest mb-2">Farming Calendar</h1>
        <p className="text-gray-600">Generate a step-by-step schedule for your season.</p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Crop</label>
            <select value={crop} onChange={(e) => setCrop(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald">
              <option value="maize">Maize</option>
              <option value="beans">Beans</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Planting Date</label>
            <input type="date" required value={plantingDate} onChange={(e) => setPlantingDate(e.target.value)} className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-kabras-emerald" />
          </div>
          <button type="submit" className="bg-kabras-forest text-white py-3 rounded-lg font-bold hover:bg-kabras-emerald transition-colors flex items-center justify-center gap-2">
            <CalendarIcon className="w-5 h-5" /> Generate Schedule
          </button>
        </form>
      </div>

      {schedule && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-kabras-forest mb-4">Your Season Timeline</h2>
          <div className="relative border-l-2 border-kabras-emerald/30 ml-4 space-y-8 pb-8">
            {schedule.map((event, index) => (
              <div key={event.id} className="relative pl-8">
                {/* Timeline Dot */}
                <div className="absolute -left-[9px] top-1 bg-white border-2 border-kabras-emerald rounded-full p-1">
                  {event.daysAfterPlanting === 0 ? (
                    <Sprout className="w-3 h-3 text-kabras-emerald" />
                  ) : event.daysAfterPlanting < 0 ? (
                    <Clock className="w-3 h-3 text-kabras-earth" />
                  ) : (
                    <CheckCircle2 className="w-3 h-3 text-kabras-emerald" />
                  )}
                </div>
                
                <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800">{event.title}</h3>
                    <span className="text-xs font-bold text-kabras-forest bg-kabras-cream px-2 py-1 rounded">
                      {event.date}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}