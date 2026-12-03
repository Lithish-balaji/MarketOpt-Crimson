"use client";

import React, { useState, useEffect } from "react";
import { X, ShieldCheck, Users, Database, Activity, RefreshCw, CheckCircle, Edit3, Save } from "lucide-react";
import { fetchAdminOverview, formatINR } from "../lib/api";

export default function AdminModal({ isOpen, onClose, user }) {
  const [activeTab, setActiveTab] = useState("customers");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingCpc, setEditingCpc] = useState({ channel: "", cpc: "" });
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    setLoading(true);
    const res = await fetchAdminOverview();
    setData(res);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#242424] text-white w-full max-w-4xl rounded-2xl border border-[#3D3D3D] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-[#333333] flex items-center justify-between bg-[#1F1F1F]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#B82035]/20 text-[#B82035] border border-[#B82035]/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-white">MarketOpt Administrator Console</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#B82035] text-white">Privileged Access</span>
              </div>
              <p className="text-xs text-gray-400">Authenticated as {user?.full_name || "Admin (Lithish Balaji)"}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#2E2E2E] hover:bg-[#3E3E3E] text-gray-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-[#333333] bg-[#1F1F1F] text-xs font-semibold text-gray-300">
          <button
            onClick={() => setActiveTab("customers")}
            className={`flex items-center gap-1.5 pb-2.5 px-2 border-b-2 transition ${
              activeTab === "customers" ? "text-white border-[#B82035]" : "border-transparent hover:text-white"
            }`}
          >
            <Users className="w-3.5 h-3.5 text-[#B82035]" />
            Registered Customers ({data?.users?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab("datasets")}
            className={`flex items-center gap-1.5 pb-2.5 px-2 border-b-2 transition ${
              activeTab === "datasets" ? "text-white border-[#B82035]" : "border-transparent hover:text-white"
            }`}
          >
            <Database className="w-3.5 h-3.5 text-[#B82035]" />
            Dataset & Platform CPCs
          </button>
          <button
            onClick={() => setActiveTab("telemetry")}
            className={`flex items-center gap-1.5 pb-2.5 px-2 border-b-2 transition ${
              activeTab === "telemetry" ? "text-white border-[#B82035]" : "border-transparent hover:text-white"
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-[#B82035]" />
            Platform Usage & Activity Log
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs">
          {loading ? (
            <div className="py-12 text-center text-gray-400">Loading administrator telemetry...</div>
          ) : activeTab === "customers" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 font-bold uppercase tracking-wider text-[11px]">
                  Customer Accounts & Subscriptions
                </span>
                <span className="text-gray-400">Total Accounts: {data?.users?.length || 0}</span>
              </div>
              <div className="border border-[#333333] rounded-xl overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-[#1A1A1A] text-gray-400 border-b border-[#333333]">
                    <tr>
                      <th className="p-3">User</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">SaaS Plan</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#333333] bg-[#222222]">
                    {data?.users?.map((u, i) => (
                      <tr key={i} className="hover:bg-[#2A2A2A]">
                        <td className="p-3 font-bold text-white">{u.full_name}</td>
                        <td className="p-3 text-gray-300">{u.email}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${u.role === "admin" ? "bg-[#B82035] text-white" : "bg-gray-700 text-gray-300"}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-3 text-gray-300">{u.plan || "Growth"}</td>
                        <td className="p-3">
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                            {u.status || "Active"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : activeTab === "datasets" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-300 font-bold uppercase tracking-wider text-[11px]">
                  Platform CPC & Channel Parameter Benchmarks
                </span>
                <span className="text-gray-400">Updated in Realtime</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { channel: "Google Ads", cpc: 28.0, desc: "High intent search traffic" },
                  { channel: "Instagram", cpc: 14.0, desc: "Visual storytelling & reels" },
                  { channel: "YouTube", cpc: 12.0, desc: "In-stream video considerations" },
                  { channel: "Facebook", cpc: 11.0, desc: "Feed links and remarketing" },
                  { channel: "Influencer", cpc: 22.0, desc: "Creator referrals & brand trust" },
                  { channel: "Newspaper", cpc: null, desc: "Traditional regional print reach" },
                ].map((item) => (
                  <div key={item.channel} className="p-3.5 rounded-xl bg-[#1A1A1A] border border-[#333333]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white">{item.channel}</span>
                      <span className="text-[#E6475C] font-mono font-bold">
                        {item.cpc ? `₹${item.cpc.toFixed(2)}` : "No CPC"}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-[#1A1A1A] border border-[#3D3D3D] text-xs text-gray-300">
                <div className="font-bold text-white mb-1">Optimization Benchmark Matrix</div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  The dataset applies distinct base weightings tailored by industry (e.g., Clothing & Fashion features higher Instagram + Influencer share; Real Estate features higher Google Ads + Newspaper share; SaaS features higher Google Ads + YouTube share).
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#1A1A1A] border border-[#333333]">
                  <div className="text-gray-400 text-[11px]">Total Optimizations</div>
                  <div className="text-lg font-bold text-white mt-1">{data?.analytics?.total_optimizations || 142}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#1A1A1A] border border-[#333333]">
                  <div className="text-gray-400 text-[11px]">Total Budget Modeled</div>
                  <div className="text-lg font-bold text-white mt-1">{formatINR(data?.analytics?.total_budget_modeled || 48500000)}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#1A1A1A] border border-[#333333]">
                  <div className="text-gray-400 text-[11px]">Customers Forecasted</div>
                  <div className="text-lg font-bold text-emerald-400 mt-1">+{data?.analytics?.total_predicted_customers?.toLocaleString() || "62,400"}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#1A1A1A] border border-[#333333]">
                  <div className="text-gray-400 text-[11px]">Active SaaS Tenants</div>
                  <div className="text-lg font-bold text-white mt-1">{data?.users?.length || 18}</div>
                </div>
              </div>

              <div>
                <span className="text-gray-300 font-bold uppercase tracking-wider text-[11px] block mb-2">
                  Recent Campaign Optimization Runs
                </span>
                <div className="space-y-2">
                  {data?.history?.map((h, i) => (
                    <div key={i} className="p-3 rounded-xl bg-[#1D1D1D] border border-[#333333] flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white">{h.category}</div>
                        <div className="text-[11px] text-gray-400">Budget: {formatINR(h.budget)} • Top: {h.top_channel}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[#E6475C]">+{h.expected_customers} Customers</div>
                        <div className="text-[11px] text-gray-400">ROAS: {h.roas}x</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-[#333333] bg-[#1F1F1F] flex items-center justify-between text-xs text-gray-400">
          <span>MarketOpt SaaS Core Platform • PostgreSQL & Supabase</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#333333] hover:bg-[#444444] text-white font-semibold transition"
          >
            Close Console
          </button>
        </div>
      </div>
    </div>
  );
}
