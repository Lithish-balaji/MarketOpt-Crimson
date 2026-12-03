"use client";

import React from "react";
import { TrendingUp, User, LogOut, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";

export default function Navbar({
  currentScreen,
  setCurrentScreen,
  user,
  onOpenAuth,
  onLogout,
  onOpenAdmin,
}) {
  return (
    <header className="sticky top-0 z-50 bg-[#242424] text-white border-b border-[#3D3D3D] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => setCurrentScreen("landing")}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B82035] to-[#7E1322] flex items-center justify-center shadow-lg shadow-[#B82035]/25 border border-[#B82035]/40 group-hover:scale-105 transition-transform">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-white">Market<span className="text-[#B82035]">Opt</span></span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#3D3D3D] text-gray-300 border border-gray-600">SaaS v2.0</span>
            </div>
            <p className="text-[10.5px] text-gray-400 font-medium tracking-wide">Intelligent Marketing Budget Allocation</p>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-gray-300">
          <button
            onClick={() => setCurrentScreen("landing")}
            className={`transition-colors hover:text-white ${currentScreen === "landing" ? "text-white border-b-2 border-[#B82035] pb-0.5" : ""}`}
          >
            Overview
          </button>
          <button
            onClick={() => setCurrentScreen("dashboard")}
            className={`transition-colors hover:text-white ${currentScreen === "dashboard" ? "text-white border-b-2 border-[#B82035] pb-0.5" : ""}`}
          >
            Optimization Engine
          </button>
          <a
            href="#capabilities"
            onClick={(e) => {
              if (currentScreen !== "landing") {
                e.preventDefault();
                setCurrentScreen("landing");
                setTimeout(() => {
                  const el = document.getElementById("capabilities");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }
            }}
            className="transition-colors hover:text-white"
          >
            Capabilities
          </a>
          <a
            href="#methodology"
            onClick={(e) => {
              if (currentScreen !== "landing") {
                e.preventDefault();
                setCurrentScreen("landing");
                setTimeout(() => {
                  const el = document.getElementById("methodology");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }
            }}
            className="transition-colors hover:text-white"
          >
            Data Engine
          </a>
        </nav>

        {/* Right CTA / User Management */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              {user.role === "admin" && (
                <button
                  onClick={onOpenAdmin}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#333333] hover:bg-[#3D3D3D] text-xs font-bold text-gray-200 border border-gray-600 transition"
                  title="Admin Telemetry Console"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B82035]" />
                  Admin Console
                </button>
              )}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A1A1A] border border-[#3D3D3D] text-xs font-semibold text-gray-200">
                <div className="w-5 h-5 rounded-full bg-[#B82035] flex items-center justify-center text-[10px] text-white font-bold">
                  {user.full_name ? user.full_name.charAt(0).toUpperCase() : "U"}
                </div>
                <span className="max-w-[120px] truncate">{user.full_name || user.email}</span>
              </div>
              <button
                onClick={onLogout}
                className="p-2 rounded-lg bg-[#333333] hover:bg-[#B82035] text-gray-300 hover:text-white transition"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth("login")}
                className="px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-200 hover:text-white hover:bg-[#333333] transition"
              >
                Sign In
              </button>
              <button
                onClick={() => setCurrentScreen("dashboard")}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#B82035] hover:bg-[#9B1B2D] text-white text-sm font-bold shadow-md shadow-[#B82035]/30 transition transform hover:-translate-y-0.5"
              >
                Launch Optimization
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
