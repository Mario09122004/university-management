"use client";

export default function UserProfile({ onBack }: { onBack: () => void }) {
  return (
    <div className="animate-in flex flex-col h-full">
      <button onClick={onBack} className="flex items-center text-brand-300 hover:text-brand-200 transition-colors mb-6 self-start">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to Hub
      </button>
      
      <div className="glass-card flex-1">
         <div className="flex items-center gap-6 mb-8 pb-8 border-b border-white/10">
           <div className="w-24 h-24 rounded-full bg-gradient-to-r from-brand-400 to-info flex items-center justify-center text-3xl font-bold shadow-lg shadow-brand-500/20">
             AX
           </div>
           <div>
             <h2 className="text-3xl font-bold">Alex Xavier</h2>
             <p className="text-white/50">Student • Faculty of Engineering</p>
             <p className="text-sm font-mono text-brand-300 mt-1">ID: 8829104</p>
           </div>
         </div>

         <h3 className="text-xl font-semibold mb-6">Safety Certifications</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="bg-success/10 border border-success/30 p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center text-success font-bold shrink-0">S1</div>
              <div>
                <h4 className="font-semibold text-white">Basic Laboratory Safety</h4>
                <p className="text-xs text-white/60 mb-2">Completed: Sep 2025 • Valid until: Sep 2026</p>
                <span className="text-xs text-success font-medium">Valid</span>
              </div>
           </div>

           <div className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start gap-4 grayscale opacity-50">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold shrink-0">R2</div>
              <div>
                <h4 className="font-semibold text-white">Advanced Robotics Hazards</h4>
                <p className="text-xs text-white/60 mb-2">Not Started</p>
                <span className="text-xs text-brand-300 font-medium cursor-pointer hover:underline">Start Course</span>
              </div>
           </div>
         </div>
      </div>
    </div>
  );
}
