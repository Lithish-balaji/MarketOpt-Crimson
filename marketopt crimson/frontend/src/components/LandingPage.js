"use client";

import React from "react";
import {
  ArrowRight,
  TrendingUp,
  PieChart,
  Target,
  BarChart3,
  ShieldCheck,
  Zap,
  CheckCircle2,
  DollarSign,
  ChevronRight,
  Users,
  Layers,
  Database,
  Building2,
  ShoppingBag,
  Hotel,
  Compass
} from "lucide-react";

export default function LandingPage({ onLaunch, onOpenAuth }) {
  const capabilities = [
    {
      number: "01",
      title: "Intelligent Budget Allocation",
      desc: "Distributes your total ad capital algorithmically across search, social, video, influencer, and traditional channels based on verified industry performance patterns.",
      icon: PieChart,
    },
    {
      number: "02",
      title: "Marketing Performance Prediction",
      desc: "Calculates realistic paid click generation using authentic platform-specific Cost-Per-Click (CPC) benchmarks rather than arbitrary estimations.",
      icon: Target,
    },
    {
      number: "03",
      title: "Customer Growth Forecasting",
      desc: "Projects tangible customer acquisitions across Cautious (0.65x), Expected (1.00x), and Optimistic (1.45x) probability scenarios without double-counting.",
      icon: Users,
    },
    {
      number: "04",
      title: "Revenue and ROAS Analysis",
      desc: "Delivers rigorous financial impact metrics including incremental revenue, growth rate, Return on Ad Spend (ROAS), and net Return on Investment (ROI).",
      icon: BarChart3,
    },
  ];

  const industryExamples = [
    { name: "Clothing & Fashion", highlight: "Influencers + Instagram", cvr: "2.8%", icon: ShoppingBag, color: "text-pink-400" },
    { name: "Hotels & Hospitality", highlight: "Instagram Visuals + Google Search", cvr: "2.2%", icon: Hotel, color: "text-amber-400" },
    { name: "Software / SaaS", highlight: "High-Intent Google Ads + YouTube", cvr: "2.0%", icon: Layers, color: "text-blue-400" },
    { name: "Tourism & Travel", highlight: "Instagram Discovery + Video Stream", cvr: "1.8%", icon: Compass, color: "text-teal-400" },
  ];

  return (
    <div className="bg-[#242424] text-white min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 border-b border-[#333333]">
        {/* Abstract background grid & ambient light */}
        <div className="absolute inset-0 bg-[radial-gradient(#3D3D3D_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[340px] bg-[#B82035]/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            {/* SaaS Category Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1A1A1A] border border-[#3D3D3D] text-xs font-semibold text-gray-300 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#B82035] animate-pulse"></span>
              Autonomous Marketing Intelligence Platform
            </div>

            {/* Main Prompt Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
              Make Every Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B82035] via-[#E6475C] to-white">Rupee Count.</span>
            </h1>

            {/* Supporting Prompt Description */}
            <p className="text-lg sm:text-xl text-gray-300 font-normal leading-relaxed mb-8 max-w-2xl mx-auto">
              Intelligent marketing budget optimization and ROI prediction for smarter business growth.
            </p>

            {/* Prominent Launch Optimization CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onLaunch}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#B82035] hover:bg-[#9B1B2D] text-white text-base font-bold shadow-xl shadow-[#B82035]/30 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 hover:shadow-2xl"
              >
                <span>Launch Optimization</span>
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={() => onOpenAuth("login")}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#1A1A1A] hover:bg-[#2F2F2F] text-gray-300 hover:text-white border border-[#3D3D3D] text-sm font-semibold transition"
              >
                Sign In with Supabase
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B82035]" />
              No Streamlit dependency. Independent commercial SaaS architecture.
            </p>
          </div>

          {/* Abstract Interactive Marketing Analytics Visualization */}
          <div className="relative max-w-5xl mx-auto bg-gradient-to-b from-[#1F1F1F] to-[#171717] rounded-2xl border border-[#3D3D3D] shadow-2xl overflow-hidden p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#333333]">
              <div>
                <span className="text-xs uppercase font-bold text-[#B82035] tracking-wider">Live Model Projection</span>
                <h3 className="text-lg font-bold text-white mt-1">Multi-Channel Budget Allocation Curve & Expected Yield</h3>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-3 py-1 rounded-md bg-[#2F2F2F] text-gray-300 border border-[#444]">Category: Clothing & Fashion</span>
                <span className="px-3 py-1 rounded-md bg-[#B82035]/20 text-[#E6475C] font-semibold border border-[#B82035]/40">Budget: ₹5,00,000</span>
              </div>
            </div>

            {/* Visual Multi-channel Split Bar */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs text-gray-400 mb-2 font-medium">
                <span>Predicted Channel Distribution</span>
                <span className="text-white font-semibold">100% Balanced Allocation</span>
              </div>
              <div className="h-7 w-full rounded-lg overflow-hidden flex bg-[#111] p-1 gap-1 border border-[#333]">
                <div style={{ width: "36.9%" }} className="bg-[#B82035] h-full rounded flex items-center justify-center text-[10px] font-bold text-white" title="Instagram: 36.9%">36.9%</div>
                <div style={{ width: "24.2%" }} className="bg-[#D32F45] h-full rounded flex items-center justify-center text-[10px] font-bold text-white" title="Influencer: 24.2%">24.2%</div>
                <div style={{ width: "14.5%" }} className="bg-[#475569] h-full rounded flex items-center justify-center text-[10px] font-bold text-white" title="Google Ads: 14.5%">14.5%</div>
                <div style={{ width: "12.4%" }} className="bg-[#334155] h-full rounded flex items-center justify-center text-[10px] font-bold text-white" title="Facebook: 12.4%">12.4%</div>
                <div style={{ width: "10.0%" }} className="bg-[#1E293B] h-full rounded flex items-center justify-center text-[10px] font-bold text-white" title="YouTube: 10.0%">10%</div>
                <div style={{ width: "2.0%" }} className="bg-[#0F172A] h-full rounded" title="Newspaper: 2.0%"></div>
              </div>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#B82035]"></span>Instagram (Visual Discovery)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#D32F45]"></span>Influencer (Social Proof)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#475569]"></span>Google Ads (Intent Search)</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#334155]"></span>Facebook (Feed Link)</span>
              </div>
            </div>

            {/* Quick Hero Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#333333]">
              <div className="p-4 rounded-xl bg-[#1E1E1E] border border-[#2F2F2F]">
                <div className="text-xs text-gray-400">Top Performing Channel</div>
                <div className="text-lg font-extrabold text-white mt-1">Instagram</div>
                <div className="text-xs text-[#E6475C] font-semibold mt-0.5">369 Expected Customers</div>
              </div>
              <div className="p-4 rounded-xl bg-[#1E1E1E] border border-[#2F2F2F]">
                <div className="text-xs text-gray-400">Estimated Total Clicks</div>
                <div className="text-lg font-extrabold text-white mt-1">29,850</div>
                <div className="text-xs text-gray-400 mt-0.5">Based on realistic CPCs</div>
              </div>
              <div className="p-4 rounded-xl bg-[#1E1E1E] border border-[#2F2F2F]">
                <div className="text-xs text-gray-400">Expected New Customers</div>
                <div className="text-lg font-extrabold text-[#E6475C] mt-1">+836</div>
                <div className="text-xs text-gray-400 mt-0.5">2.8% Conversion Base</div>
              </div>
              <div className="p-4 rounded-xl bg-[#1E1E1E] border border-[#2F2F2F]">
                <div className="text-xs text-gray-400">Projected ROAS</div>
                <div className="text-lg font-extrabold text-white mt-1">2.50x</div>
                <div className="text-xs text-gray-400 mt-0.5">+83.3% Rev Growth</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: 4 MAIN CAPABILITIES */}
      <section id="capabilities" className="py-20 bg-[#1F1F1F] border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#B82035] uppercase tracking-wider">Engine Architecture</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              Four Pillars of Scientific Budget Optimization
            </h2>
            <p className="text-sm text-gray-400 mt-3">
              MarketOpt replaces subjective marketing guesswork with empirical channel modeling and scenario calculations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="bg-[#242424] border border-[#383838] hover:border-[#B82035]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-gray-500 group-hover:text-[#B82035] transition-colors">{c.number}</span>
                    <div className="w-10 h-10 rounded-xl bg-[#2D2D2D] group-hover:bg-[#B82035] text-gray-300 group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#E6475C] transition-colors">{c.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: DATA ENGINE & LOGIC */}
      <section id="methodology" className="py-20 bg-[#242424] border-b border-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-[#B82035] uppercase tracking-wider">Authentic Industry Benchmarks</span>
              <h2 className="text-3xl font-extrabold text-white mt-2 leading-tight">
                Built Around Verified Vertical Patterns, Not Arbitrary Percentages
              </h2>
              <p className="text-sm text-gray-300 mt-4 leading-relaxed">
                Advertising efficacy differs drastically across industries. MarketOpt uses tailored industry matrices—allocating higher percentages to Instagram and creator collaborations for fashion & lifestyle, while prioritizing high-intent search for enterprise software and real estate.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                {industryExamples.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="p-4 rounded-xl bg-[#1D1D1D] border border-[#333333]">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon className={`w-4 h-4 ${item.color}`} />
                        <h4 className="text-sm font-bold text-white">{item.name}</h4>
                      </div>
                      <div className="text-xs text-gray-400">Core: <span className="text-gray-200 font-medium">{item.highlight}</span></div>
                      <div className="text-[11px] text-[#B82035] font-semibold mt-1">Benchmark CVR: {item.cvr}</div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <button
                  onClick={onLaunch}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B82035] hover:bg-[#9B1B2D] text-white font-bold text-sm shadow-lg shadow-[#B82035]/25 transition"
                >
                  Configure Your Campaign Plan
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Calculations Breakdown Preview */}
            <div className="bg-[#1A1A1A] p-6 rounded-2xl border border-[#383838]">
              <div className="flex items-center gap-2 pb-4 border-b border-[#333] mb-4">
                <Database className="w-4 h-4 text-[#B82035]" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-300">Underlying Mathematical Logic</span>
              </div>

              <div className="space-y-4">
                <div className="p-3.5 rounded-lg bg-[#242424] border border-[#333]">
                  <div className="text-xs font-semibold text-gray-300">1. Channel Budget Allocation</div>
                  <div className="font-mono text-[11px] text-[#B82035] mt-1">Allocated Budget = Total Budget × KNN Predicted Share %</div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#242424] border border-[#333]">
                  <div className="text-xs font-semibold text-gray-300">2. Real Traffic Generation</div>
                  <div className="font-mono text-[11px] text-gray-300 mt-1">Estimated Clicks = Allocated Spend ÷ Benchmark CPC</div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#242424] border border-[#333]">
                  <div className="text-xs font-semibold text-gray-300">3. Customer Growth Prediction (3 Scenarios)</div>
                  <div className="font-mono text-[11px] text-gray-300 mt-1">
                    New Customers = Estimated Clicks × Effective CVR × Multiplier<br/>
                    • Cautious: 0.65x | Expected: 1.00x | Optimistic: 1.45x
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#242424] border border-[#333]">
                  <div className="text-xs font-semibold text-gray-300">4. Revenue Growth & Return on Ad Spend</div>
                  <div className="font-mono text-[11px] text-emerald-400 mt-1">
                    ROAS = (Revenue After - Revenue Before) ÷ Ad Budget<br/>
                    ROI = ((Revenue Increase - Ad Budget) ÷ Ad Budget) × 100%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-[#171717] text-gray-400 text-xs border-t border-[#2F2F2F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">Market<span className="text-[#B82035]">Opt</span></span>
            <span>– Intelligent Marketing Budget Optimization and ROI Prediction System</span>
          </div>
          <div className="text-gray-400">
            Engineered by <span className="text-gray-200 font-semibold">Lithish Balaji</span> | Autonomous SaaS Edition
          </div>
        </div>
      </footer>
    </div>
  );
}
