"use client";

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import LandingPage from "../components/LandingPage";
import OptimizationDashboard from "../components/OptimizationDashboard";
import AuthModal from "../components/AuthModal";
import AdminModal from "../components/AdminModal";

export default function Home() {
  // Screen 1: "landing", Screen 2: "dashboard"
  const [currentScreen, setCurrentScreen] = useState("landing");

  // User state
  const [user, setUser] = useState(null);

  // Modals state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState("login");
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const handleOpenAuth = (tab = "login") => {
    setAuthTab(tab);
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleLaunchOptimization = () => {
    setCurrentScreen("dashboard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F2EF]">
      {/* Global Navigation Bar */}
      <Navbar
        currentScreen={currentScreen}
        setCurrentScreen={setCurrentScreen}
        user={user}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Main Screen Renderer */}
      <div className="flex-1">
        {currentScreen === "landing" ? (
          <LandingPage
            onLaunch={handleLaunchOptimization}
            onOpenAuth={handleOpenAuth}
          />
        ) : (
          <OptimizationDashboard
            user={user}
          />
        )}
      </div>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialTab={authTab}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* Admin Telemetry & Dataset Modal */}
      <AdminModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        user={user}
      />
    </div>
  );
}
