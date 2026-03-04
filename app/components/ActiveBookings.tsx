"use client";

export default function ActiveBookings({ onBack }: { onBack: () => void }) {
  return (
    <div className="animate-in flex flex-col h-full">
      <button onClick={onBack} className="flex items-center text-brand-300 hover:text-brand-200 transition-colors mb-6 self-start">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 mr-1">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        Back to Hub
      </button>
      
      <div className="glass-card flex-1">
        <h2 className="text-2xl font-bold mb-6">Active Bookings</h2>
        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 p-5 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-sm text-brand-300 font-mono mb-1">MAR 05, 2026 • 14:00 - 16:00</div>
              <div className="font-semibold text-lg">Electronics Lab 03</div>
              <div className="text-sm text-white/50">Faculty of Engineering • Main Block</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-success/20 text-success rounded-full text-xs font-bold border border-success/30">Confirmed</span>
              <button className="text-destructive/70 hover:text-destructive transition-colors p-2" title="Cancel Booking">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
