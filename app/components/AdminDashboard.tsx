"use client";

import { useState } from "react";
import AdminQueue from "./AdminQueue";
import AdminSpaces from "./AdminSpaces";

export type AdminView = "hub" | "queue" | "spaces" | "analytics";

export default function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<AdminView>("hub");

  return (
    <div className="min-h-screen bg-transparent text-white p-4 md:p-8 flex flex-col items-center">
      {/* Top Navigation / Header */}
      <header className="w-full max-w-5xl flex items-center justify-between mb-8 animate-in delay-100">
         <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-warning/20 rounded-xl flex items-center justify-center border border-warning/30">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-warning">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014-5.395c-.312 1.53-.557 3.11-.722 4.757m0 0c-.165 1.647-.243 3.32-.243 5.013 0 1.693.078 3.366.243 5.013m-.243-5.013c.165 1.647.41 3.227.722 4.757m1.258-2.613a23.91 23.91 0 01-1.014 5.395m1.014-5.395c.218.96.406 1.93.562 2.91" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">Administration Hub</h1>
            <p className="text-xs text-white/50">Resource Control Center</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {currentView !== "hub" && (
            <button 
              onClick={() => setCurrentView("hub")}
              className="px-4 py-2 text-sm font-medium bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
            >
              Back to Hub
            </button>
          )}
          <button 
            onClick={onLogout} 
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-destructive/20 border border-white/10 hover:border-destructive/50 flex items-center justify-center transition-colors text-white/70 hover:text-destructive group"
            title="Logout"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-5xl flex-1 flex flex-col relative">
        {currentView === "hub" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in delay-200 h-full content-start">
            
            <div className="md:col-span-3 mb-4">
              <h2 className="text-3xl font-bold mb-2">System Overview</h2>
              <div className="flex gap-4 mt-4">
                <div className="px-4 py-2 rounded-lg bg-surface border border-white/10 flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-success animate-pulse"></div>
                  <span className="text-sm font-medium">All APIs Operational</span>
                </div>
              </div>
            </div>

            {/* Dashboard Action Cards */}
            <button 
              onClick={() => setCurrentView("queue")}
              className="glass-card text-left group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-warning/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-warning/20 transition-colors"></div>
              <div className="w-12 h-12 bg-warning/20 rounded-xl flex items-center justify-center mb-6 border border-warning/30 text-warning group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Request Queue</h3>
              <p className="text-sm text-white/50 mb-4">Approve or reject pending reservations for restricted labs.</p>
              
              <div className="flex items-center text-warning text-sm font-medium mt-auto group-hover:translate-x-1 transition-transform">
                3 Pending Alerts
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </div>
            </button>

            <button 
              onClick={() => setCurrentView("spaces")}
              className="glass-card text-left group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-500/20 transition-colors"></div>
              <div className="w-12 h-12 bg-brand-500/20 rounded-xl flex items-center justify-center mb-6 border border-brand-500/30 text-brand-400 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Manage Spaces</h3>
              <p className="text-sm text-white/50 mb-4">Set maintenance blocks, update equipment lists, and view occupancy.</p>
              
              <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-brand-300 font-medium font-mono">CHEM-B BLOCK</div>
                  <div className="text-sm font-semibold truncate text-white/50">Maintenance Active</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-destructive"></div>
              </div>
            </button>

            <div className="glass-card flex flex-col items-center justify-center text-center opacity-50 cursor-not-allowed">
              <div className="w-12 h-12 bg-info/10 rounded-xl flex items-center justify-center mb-4 border border-info/20 text-info">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-1">Usage Analytics</h3>
              <p className="text-xs text-white/50">Coming Q3</p>
            </div>

          </div>
        )}

        {currentView === "queue" && <AdminQueue onBack={() => setCurrentView("hub")} />}
        {currentView === "spaces" && <AdminSpaces onBack={() => setCurrentView("hub")} />}
      </main>
    </div>
  );
}
