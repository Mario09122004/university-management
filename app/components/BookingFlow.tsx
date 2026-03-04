"use client";

import { useState } from "react";

// Mocking user profile possessing cert 'S1' but NOT 'R2'
const userCerts = ["S1"]; 

export default function BookingFlow({ 
  lab, 
  onCancel, 
  onSuccess 
}: { 
  lab: { id: string, name: string, certsRequired: string[] },
  onCancel: () => void,
  onSuccess: () => void
}) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [bookingState, setBookingState] = useState<"idle" | "submitting" | "success">("idle");

  // State-Based Interception: Prerequisite Check
  const missingCerts = lab.certsRequired.filter(cert => !userCerts.includes(cert));
  const meetsPrerequisites = missingCerts.length === 0;

  const handleBook = () => {
    if (!meetsPrerequisites) {
      setShowWarning(true);
      return;
    }

    setBookingState("submitting");
    // Simulate API delay
    setTimeout(() => {
      setBookingState("success");
    }, 1500);
  };

  if (showWarning) {
    return (
      <div className="animate-in h-full flex flex-col items-center justify-center text-center p-8">
        <div className="w-20 h-20 bg-warning/20 border border-warning/50 rounded-full flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-warning">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2.25m-1.53 4.122h3.06m-3.06 0a1.5 1.5 0 01-1.5-1.5V10.5a3 3 0 116 0v4.378a1.5 1.5 0 01-1.5 1.5h-3.06zM12 21a9 9 0 110-18 9 9 0 010 18z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-4">Prerequisites Not Met</h2>
        <p className="text-white/60 max-w-md mb-8">
          You cannot book <span className="text-white font-semibold">{lab.name}</span> because you are missing the required safety certifications:
        </p>
        <div className="flex gap-4 mb-8">
          {missingCerts.map((c, i) => (
            <div key={i} className="px-4 py-2 bg-destructive/20 border border-destructive/50 text-destructive font-bold rounded-lg">
              Certification Module: {c}
            </div>
          ))}
        </div>
        <div className="flex gap-4">
          <button onClick={() => setShowWarning(false)} className="glass-button-secondary">Back to Calendar</button>
          <button onClick={onCancel} className="glass-button bg-info/20 hover:bg-info/30 text-info shadow-none hover:shadow-none border border-info/30">
            Go to Training Portal
          </button>
        </div>
      </div>
    );
  }

  if (bookingState === "success") {
    return (
      <div className="animate-in h-full flex flex-col items-center justify-center text-center p-8">
        <div className="w-24 h-24 bg-success/20 border-2 border-success/50 rounded-full flex items-center justify-center mb-6 scale-in">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-12 h-12 text-success">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
        <p className="text-white/60 max-w-md mb-8">
          Your request for {lab.name} at {selectedSlot} has been successfully submitted and approved.
        </p>
        <button onClick={onSuccess} className="glass-button w-48">
          Back to Hub
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">{lab.name}</h2>
          <p className="text-brand-300">Select a time slot for tomorrow</p>
        </div>
        <button onClick={onCancel} className="glass-button-secondary py-2 px-4 text-sm">Cancel</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {["08:00 AM", "10:00 AM", "01:00 PM", "03:00 PM"].map((slot) => (
          <button
            key={slot}
            onClick={() => setSelectedSlot(slot)}
            className={`p-4 rounded-xl border text-center transition-all ${
              selectedSlot === slot 
                ? "bg-brand-500 border-brand-400 shadow-[0_0_15px_rgba(45,212,191,0.5)]" 
                : "bg-white/5 border-white/10 hover:bg-white/10"
            }`}
          >
            <div className={`font-bold ${selectedSlot === slot ? "text-white" : "text-white/70"}`}>{slot}</div>
            <div className={`text-xs mt-1 ${selectedSlot === slot ? "text-white/80" : "text-white/40"}`}>2h block</div>
          </button>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-white/10 flex justify-end">
        <button 
          onClick={handleBook}
          disabled={!selectedSlot || bookingState === "submitting"}
          className="glass-button w-full md:w-auto flex items-center justify-center min-w-[200px]"
        >
          {bookingState === "submitting" ? (
             <div className="flex items-center gap-2">
               <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
               Processing...
             </div>
          ) : (
            "Confirm Booking"
          )}
        </button>
      </div>
    </div>
  );
}
