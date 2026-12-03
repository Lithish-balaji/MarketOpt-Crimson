"use client";

import React, { useState } from "react";
import { X, Lock, Mail, User, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { loginUser, signupUser } from "../lib/api";

export default function AuthModal({ isOpen, onClose, initialTab = "login", onAuthSuccess }) {
  const [tab, setTab] = useState(initialTab);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      if (tab === "login") {
        if (!email || !password) {
          setError("Please provide both email/username and password.");
          setLoading(false);
          return;
        }
        const res = await loginUser(email, password);
        onAuthSuccess(res.user);
        onClose();
      } else {
        if (!fullName || !email || !password) {
          setError("Please complete all fields.");
          setLoading(false);
          return;
        }
        if (password.length < 6) {
          setError("Password must be at least 6 characters.");
          setLoading(false);
          return;
        }
        const res = await signupUser(fullName, email, password);
        setSuccessMsg("Account created successfully! You can now log in.");
        setTab("login");
      }
    } catch (err) {
      setError(err.message || "Authentication failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemoAdmin = () => {
    setEmail("owner");
    setPassword("Owner@123");
    setTab("login");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#242424] text-white w-full max-w-md rounded-2xl border border-[#3D3D3D] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-[#333333] flex items-center justify-between bg-[#1F1F1F]">
          <div>
            <h3 className="text-lg font-extrabold text-white">Market<span className="text-[#B82035]">Opt</span> Account</h3>
            <p className="text-xs text-gray-400">Secure Supabase Authentication Portal</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#2E2E2E] hover:bg-[#3E3E3E] text-gray-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 p-1.5 mx-6 mt-4 bg-[#1A1A1A] rounded-xl border border-[#333333] text-xs font-semibold">
          <button
            type="button"
            onClick={() => { setTab("login"); setError(""); }}
            className={`py-2 rounded-lg transition ${tab === "login" ? "bg-[#B82035] text-white shadow-sm" : "text-gray-400 hover:text-white"}`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => { setTab("signup"); setError(""); }}
            className={`py-2 rounded-lg transition ${tab === "signup" ? "bg-[#B82035] text-white shadow-sm" : "text-gray-400 hover:text-white"}`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs font-medium">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800 text-emerald-300 text-xs font-medium">
              {successMsg}
            </div>
          )}

          {tab === "signup" && (
            <div>
              <label className="block text-gray-300 font-semibold mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="e.g. Lithish Balaji"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-[#3D3D3D] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#B82035]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Username or Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder={tab === "login" ? "owner or you@example.com" : "you@example.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-[#3D3D3D] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#B82035]"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1A1A1A] border border-[#3D3D3D] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#B82035]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#B82035] hover:bg-[#9B1B2D] text-white font-bold text-xs shadow-lg shadow-[#B82035]/30 flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            {loading ? "Authenticating..." : tab === "login" ? "Sign In to MarketOpt ➔" : "Create Free Account ➔"}
          </button>

          {/* Master Owner Bypass Hint */}
          <div className="pt-2">
            <div className="p-3 rounded-xl bg-[#1A1A1A] border border-dashed border-[#3D3D3D] text-[11px] text-gray-400 flex items-center justify-between">
              <div>
                <span className="text-gray-200 font-bold">Admin Master Bypass:</span><br />
                <code>owner</code> / <code>Owner@123</code>
              </div>
              <button
                type="button"
                onClick={handleFillDemoAdmin}
                className="px-2.5 py-1 rounded bg-[#2D2D2D] hover:bg-[#3D3D3D] text-[10px] text-gray-200 font-semibold"
              >
                Autofill
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
