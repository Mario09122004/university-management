"use client";
import { useState } from "react";

export default function AdminSpaces({ onBack }: { onBack: () => void }) {
  const [isMaintenance, setIsMaintenance] = useState(false);

  return (
    <div className="animate-in flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-6">Manage Spaces</h2>

      <div className="glass-card mb-8 p-6 flex items-center justify-between border-brand-500/30">
        <div>
           <h3 className="text-lg font-semibold mb-1">Quick Maintenance Override</h3>
           <p className="text-sm text-white/60">Lock down a facility for immediate maintenance cleaning. Cancels all bookings.</p>
        </div>
        <button 
          onClick={() => setIsMaintenance(!isMaintenance)}
          className={`px-6 py-3 rounded-xl font-bold transition-all shadow-lg ${
            isMaintenance 
              ? "bg-destructive/20 text-destructive border border-destructive/50 shadow-destructive/20" 
              : "bg-surface border border-white/10 hover:bg-white/10"
          }`}
        >
          {isMaintenance ? "Unlock Building" : "Lockdown Sector A"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/5 border border-white/10 rounded-xl p-5 relative overflow-hidden">
          {isMaintenance && (
            <div className="absolute inset-0 bg-destructive/10 backdrop-blur-[2px] z-10 flex items-center justify-center">
              <div className="bg-destructive text-white font-bold px-4 py-1 rounded shadow-lg transform rotate-[-15deg] border border-white/20">
                 MAINTENANCE
              </div>
            </div>
          )}
          <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="font-semibold text-lg">Electronics Lab 03</h4>
              <p className="text-sm text-white/50">Sector A</p>
            </div>
            <div className="text-xs bg-success/20 text-success px-2 py-1 rounded border border-success/30 font-bold">Available</div>
          </div>
          <p className="text-sm mb-4 text-white/80">Equipped with 15x Oscilloscopes, 30x Soldering Stations.</p>
          <button className="text-brand-300 text-sm hover:underline font-medium">Edit Configuration →</button>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
           <div className="flex justify-between items-start mb-4">
            <div>
              <h4 className="font-semibold text-lg">Advanced Robotics</h4>
              <p className="text-sm text-white/50">Sector B</p>
            </div>
            <div className="text-xs bg-warning/20 text-warning px-2 py-1 rounded border border-warning/30 font-bold">In Use (100%)</div>
          </div>
          <p className="text-sm mb-4 text-white/80">KUKA Arms, 3D Print Farm. 15 Active Students.</p>
          <button className="text-brand-300 text-sm hover:underline font-medium">Edit Configuration →</button>
        </div>
      </div>
    </div>
  );
}
