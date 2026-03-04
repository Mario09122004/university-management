"use client";

import { useState } from "react";
import BookingFlow from "./BookingFlow";

type SearchStep = "faculty" | "building" | "lab" | "booking";

export default function SearchFlow({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState<SearchStep>("faculty");
  
  // Selection state
  const [faculty, setFaculty] = useState<string | null>(null);
  const [building, setBuilding] = useState<string | null>(null);
  const [lab, setLab] = useState<string | null>(null);

  // Mock Data
  const faculties = [
    { id: "eng", name: "Faculty of Engineering", icon: "⚙️", count: 12 },
    { id: "sci", name: "Faculty of Sciences", icon: "🔬", count: 8 },
    { id: "art", name: "Faculty of Arts & Design", icon: "🎨", count: 5 },
  ];

  const buildings = [
    { id: "b1", name: "Main Engineering Block", code: "ENG-A" },
    { id: "b2", name: "Research Annex", code: "ENG-B" },
    { id: "b3", name: "Innovation Center", code: "INC-1" },
  ];

  const labs = [
    { id: "l1", name: "Electronics Lab 03", equipment: ["Oscilloscopes", "Soldering Stations", "Multimeters"], certsRequired: ["S1"] },
    { id: "l2", name: "Advanced Robotics", equipment: ["KUKA Arms", "3D Printers"], certsRequired: ["S1", "R2"] },
    { id: "l3", name: "Computer Graphics", equipment: ["High-End GPUs", "VR Headsets"], certsRequired: [] },
  ];

  const handleSelectFaculty = (id: string) => {
    setFaculty(id);
    setStep("building");
  };

  const handleSelectBuilding = (id: string) => {
    setBuilding(id);
    setStep("lab");
  };

  const handleSelectLab = (id: string) => {
    setLab(id);
    setStep("booking");
  };

  const currentPath = [
    faculty ? faculties.find(f => f.id === faculty)?.name : null,
    building ? buildings.find(b => b.id === building)?.name : null,
    lab ? labs.find(l => l.id === lab)?.name : null
  ].filter(Boolean);

  return (
    <div className="w-full flex-1 flex flex-col animate-in">
      
      {/* Breadcrumb Navigation - The Hierarchical Path */}
      <div className="mb-6 flex items-center text-sm font-medium overflow-x-auto pb-2 scrollbar-hide">
        <button 
          onClick={() => setStep("faculty")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap
            ${step === "faculty" ? "bg-brand-500 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}
        >
          All Faculties
        </button>
        
        {faculty && (
          <>
            <span className="text-white/20 mx-2">/</span>
            <button 
              onClick={() => setStep("building")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap
                ${step === "building" ? "bg-brand-500 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}
            >
              {faculties.find(f => f.id === faculty)?.name}
            </button>
          </>
        )}

        {building && (
          <>
            <span className="text-white/20 mx-2">/</span>
            <button 
              onClick={() => setStep("lab")}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap
                ${step === "lab" ? "bg-brand-500 text-white" : "text-white/50 hover:text-white hover:bg-white/5"}`}
            >
              {buildings.find(b => b.id === building)?.name}
            </button>
          </>
        )}

        {lab && (
          <>
            <span className="text-white/20 mx-2">/</span>
            <div className="px-3 py-1.5 rounded-lg bg-brand-500 text-white whitespace-nowrap">
              Booking Flow
            </div>
          </>
        )}
      </div>

      <div className="glass-card flex-1 flex flex-col">
        {step === "faculty" && (
          <div className="animate-in delay-100">
            <h2 className="text-2xl font-bold mb-6">Select Faculty</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {faculties.map((f) => (
                <button 
                  key={f.id}
                  onClick={() => handleSelectFaculty(f.id)}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-500/50 p-6 rounded-xl flex items-start gap-4 transition-all group text-left"
                >
                  <div className="text-4xl group-hover:scale-110 transition-transform">{f.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{f.name}</h3>
                    <p className="text-sm text-brand-300">{f.count} Labs available</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "building" && (
          <div className="animate-in">
            <h2 className="text-2xl font-bold mb-6">Select Building</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {buildings.map((b) => (
                <button 
                  key={b.id}
                  onClick={() => handleSelectBuilding(b.id)}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-500/50 p-6 rounded-xl flex items-center justify-between transition-all group text-left"
                >
                  <div>
                    <h3 className="font-semibold text-lg">{b.name}</h3>
                    <p className="text-sm text-white/50">{b.code}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "lab" && (
          <div className="animate-in">
            <h2 className="text-2xl font-bold mb-6">Select Lab</h2>
            <div className="space-y-4">
              {labs.map((l) => (
                <div key={l.id} className="bg-white/5 border border-white/10 p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:bg-white/10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-xl">{l.name}</h3>
                      {l.certsRequired.length > 0 ? (
                        <span className="px-2 py-1 rounded bg-warning/20 text-warning text-xs font-bold border border-warning/30">
                          Requires Certs
                        </span>
                      ) : (
                        <span className="px-2 py-1 rounded bg-success/20 text-success text-xs font-bold border border-success/30">
                          Open Access
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {l.equipment.map((eq, i) => (
                        <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/70">
                          {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleSelectLab(l.id)}
                    className="glass-button bg-brand-600 hover:bg-brand-500 w-full md:w-auto shrink-0"
                  >
                    View Schedule
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === "booking" && lab && (
          <BookingFlow 
            lab={labs.find(l => l.id === lab)!} 
            onCancel={() => setStep("lab")}
            onSuccess={onComplete}
          />
        )}
      </div>
    </div>
  );
}
