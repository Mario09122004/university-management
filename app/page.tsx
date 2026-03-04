"use client";

import { useState } from "react";
import LoginView from "./components/LoginView";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";

export default function Home() {
  const [role, setRole] = useState<"student" | "admin" | null>(null);

  if (!role) {
    return <LoginView onLogin={setRole} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {role === "student" ? (
        <StudentDashboard onLogout={() => setRole(null)} />
      ) : (
        <AdminDashboard onLogout={() => setRole(null)} />
      )}
    </div>
  );
}
