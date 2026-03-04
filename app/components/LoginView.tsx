"use client";

import { useState } from "react";

export default function LoginView({ onLogin }: { onLogin: (role: "student" | "admin") => void }) {
  const [isHovered, setIsHovered] = useState<"student" | "admin" | null>(null);

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-50 z-0"></div>
      
      <div className="glass-card max-w-md w-full z-10 animate-in">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-400 to-brand-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-brand-500/30 transform transition-transform hover:scale-110">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.315 48.315 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Digital Concierge</h1>
          <p className="text-brand-100/70 text-sm">University Resource Management</p>
        </div>

        <div className="space-y-4">
          <p className="text-center text-sm font-medium text-white/50 mb-6 uppercase tracking-wider">Select your role</p>
          
          <button 
            onClick={() => onLogin("student")}
            onMouseEnter={() => setIsHovered("student")}
            onMouseLeave={() => setIsHovered(null)}
            className={`w-full relative group overflow-hidden rounded-xl border p-4 transition-all duration-300 flex items-center justify-between
              ${isHovered === "student" ? "bg-white/10 border-brand-400" : "bg-white/5 border-white/10"}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-info/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-info">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">Student</div>
                <div className="text-xs text-white/50">Book spaces & equipment</div>
              </div>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-brand-400">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          </button>

          <button 
            onClick={() => onLogin("admin")}
            onMouseEnter={() => setIsHovered("admin")}
            onMouseLeave={() => setIsHovered(null)}
            className={`w-full relative group overflow-hidden rounded-xl border p-4 transition-all duration-300 flex items-center justify-between
              ${isHovered === "admin" ? "bg-white/10 border-warning" : "bg-white/5 border-white/10"}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-warning">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014-5.395c-.312 1.53-.557 3.11-.722 4.757m0 0c-.165 1.647-.243 3.32-.243 5.013 0 1.693.078 3.366.243 5.013m-.243-5.013c.165 1.647.41 3.227.722 4.757m1.258-2.613a23.91 23.91 0 01-1.014 5.395m1.014-5.395c.218.96.406 1.93.562 2.91" />
                </svg>
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">Administrator</div>
                <div className="text-xs text-white/50">Manage queue & spaces</div>
              </div>
            </div>
            <div className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-warning">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </main>
  );
}
