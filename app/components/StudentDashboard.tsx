"use client";

import { useState } from "react";
import SearchFlow from "./SearchFlow";
import ActiveBookings from "./ActiveBookings";
import UserProfile from "./UserProfile";

export type StudentView = "hub" | "search" | "bookings" | "profile";

export default function StudentDashboard({ onLogout }: { onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<StudentView>("hub");

  return (
    <div className="min-h-screen bg-transparent text-white p-4 md:p-8 flex flex-col items-center">
      {/* Top Navigation / Header */}
      <header className="w-full max-w-5xl flex items-center justify-between mb-8 animate-in delay-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-500/20 rounded-xl flex items-center justify-center border border-brand-500/30">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-brand-300">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">Student Portal</h1>
            <p className="text-xs text-white/50">Digital Concierge</p>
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
              <h2 className="text-3xl font-bold mb-2">Welcome back, Alex.</h2>
              <p className="text-white/60">What would you like to do today?</p>
            </div>

            {/* Dashboard Action Cards (Hub-and-Spoke concept) */}
            <button 
              onClick={() => setCurrentView("search")}
              className="glass-card text-left group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-500/20 transition-colors"></div>
              <div className="w-12 h-12 bg-brand-500/20 rounded-xl flex items-center justify-center mb-6 border border-brand-500/30 text-brand-300 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Find & Book Labs</h3>
              <p className="text-sm text-white/50 mb-4">Search by faculty, building, or specific equipment requirements.</p>
              <div className="flex items-center text-brand-400 text-sm font-medium mt-auto group-hover:translate-x-1 transition-transform">
                Start Search 
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </div>
            </button>

            <button 
              onClick={() => setCurrentView("bookings")}
              className="glass-card text-left group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden"
            >
               <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-success/20 transition-colors"></div>
              <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center mb-6 border border-success/30 text-success group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">Active Bookings</h3>
              <p className="text-sm text-white/50 mb-4">View or manage your upcoming laboratory reservations.</p>
              
              <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-xs text-brand-300 font-medium font-mono">TODAY, 14:00</div>
                  <div className="text-sm font-semibold truncate">Electronics Lab 03</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              </div>
            </button>

            <button 
              onClick={() => setCurrentView("profile")}
              className="glass-card text-left group hover:-translate-y-1 transition-transform cursor-pointer relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-info/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-info/20 transition-colors"></div>
              <div className="w-12 h-12 bg-info/20 rounded-xl flex items-center justify-center mb-6 border border-info/30 text-info group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">My Certifications</h3>
              <p className="text-sm text-white/50 mb-4">Manage your prerequisites, safety passes, and user profile.</p>
              <div className="flex -space-x-2 mt-4">
                <div className="w-8 h-8 rounded-full bg-surface border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-success" title="Basic Safety">S1</div>
                <div className="w-8 h-8 rounded-full bg-surface border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-success" title="Laser Ops">L2</div>
                <div className="w-8 h-8 rounded-full bg-surface border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold text-white/30" title="Biohazard">B1</div>
              </div>
            </button>

          </div>
        )}

        {currentView === "search" && <SearchFlow onComplete={() => setCurrentView("hub")} />}
        {currentView === "bookings" && <ActiveBookings onBack={() => setCurrentView("hub")} />}
        {currentView === "profile" && <UserProfile onBack={() => setCurrentView("hub")} />}
      </main>
    </div>
  );
}
