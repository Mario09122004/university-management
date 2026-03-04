"use client";

import { useState } from "react";

export default function AdminQueue({ onBack }: { onBack: () => void }) {
  const [requests, setRequests] = useState([
    { id: "REQ-01", student: "Sarah Jenkins", lab: "Advanced Robotics (ENG-B)", time: "Tomorrow, 09:00 AM", status: "pending" },
    { id: "REQ-02", student: "Marcus Doe", lab: "Bio-Materials Lab", time: "Tomorrow, 14:00 PM", status: "pending" },
    { id: "REQ-03", student: "Emma Lin", lab: "Computer Graphics (VR)", time: "Fri, 10:00 AM", status: "pending" }
  ]);

  const handleAction = (id: string, action: "approve" | "reject") => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: action } : req
    ));
  };

  const pendingRequests = requests.filter(r => r.status === "pending");

  return (
    <div className="animate-in flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Request Queue</h2>
        <span className="px-3 py-1 bg-warning/20 border border-warning/50 text-warning rounded-full text-xs font-bold">
          {pendingRequests.length} Pending
        </span>
      </div>
      
      <div className="space-y-4 flex-1">
        {requests.map(req => (
          <div key={req.id} className={`p-5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all
            ${req.status === "pending" ? "bg-white/5 border-white/10" : 
              req.status === "approve" ? "bg-success/5 border-success/30 opacity-70" : 
              "bg-destructive/5 border-destructive/30 opacity-70"}`}>
            
            <div>
              <div className="flex items-center gap-3 mb-1">
                 <span className="font-mono text-xs text-white/50">{req.id}</span>
                 {req.status === "approve" && <span className="text-xs text-success font-bold uppercase">Approved</span>}
                 {req.status === "reject" && <span className="text-xs text-destructive font-bold uppercase">Rejected</span>}
              </div>
              <h3 className="font-semibold text-lg">{req.student}</h3>
              <p className="text-sm text-white/70">Requesting: <span className="text-brand-300">{req.lab}</span> • {req.time}</p>
            </div>

            {req.status === "pending" && (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleAction(req.id, "reject")}
                  className="px-4 py-2 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/30 font-medium text-sm transition-colors"
                >
                  Reject
                </button>
                <button 
                  onClick={() => handleAction(req.id, "approve")}
                  className="px-4 py-2 rounded-lg bg-success/20 hover:bg-success/30 text-success border border-success/30 font-medium text-sm transition-colors shadow-lg shadow-success/10"
                >
                  Approve
                </button>
              </div>
            )}
          </div>
        ))}
        
        {requests.length === 0 && (
           <div className="h-48 flex items-center justify-center text-white/40 border border-white/10 border-dashed rounded-xl">
             No pending requests at this time.
           </div>
        )}
      </div>
    </div>
  );
}
