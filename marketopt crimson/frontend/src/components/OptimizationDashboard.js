"use client";

import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Search,
  Instagram,
  Youtube,
  Facebook,
  Newspaper,
  Layers,
  ArrowUpRight,
  Info,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Maximize2
} from "lucide-react";
import { formatINR, formatCount, formatPct, fetchOptimization } from "../lib/api";

// Icon mapping helper
function renderChannelIcon(channelName, className = "w-5 h-5") {
  switch (channelName) {
    case "Google Ads":
      return <Search className={`${className} text-[#2563EB]`} />;
    case "Instagram":
      return <Instagram className={`${className} text-[#DB2777]`} />;
    case "YouTube":
      return <Youtube className={`${className} text-[#DC2626]`} />;
    case "Facebook":
      return <Facebook className={`${className} text-[#0E7490]`} />;
    case "Influencer":
      return <Sparkles className={`${className} text-[#D97706]`} />;
    case "Newspaper":
      return <Newspaper className={`${className} text-[#78716C]`} />;
    default:
      return <Layers className={className} />;
  }
}

export default function OptimizationDashboard({ user }) {
  // Input sidebar state (starts open, takes ~27% of screen)
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Form inputs
  const [category, setCategory] = useState("Clothing & Fashion");
  const [budget, setBudget] = useState(500000);
  const [tier, setTier] = useState("Mid"); // ONLY 3: Budget, Mid, Premium
  const [style, setStyle] = useState("Digital-First");
  const [revBefore, setRevBefore] = useState(1500000);
  const [revAfter, setRevAfter] = useState(2750000);

  // Optimization calculation results & status
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Single expanded channel state for interactive calculations (only one open at a time)
  const [selectedChannel, setSelectedChannel] = useState("Instagram");

  const categories = [
    "Clothing & Fashion",
    "Hotels & Hospitality",
    "Tourism & Travel",
    "Restaurant & Food",
    "Software / SaaS",
    "Real Estate",
    "Electronics & Tech",
    "FMCG (Food & Beverages)",
    "Healthcare & Wellness",
    "Education & EdTech"
  ];

  // Run initial optimization on mount
  useEffect(() => {
    handleRunOptimization();
  }, []);

  const handleRunOptimization = async () => {
    setLoading(true);
    try {
      const data = await fetchOptimization({
        category,
        budget: Number(budget),
        tier,
        style,
        revenue_before: Number(revBefore),
        revenue_after: Number(revAfter),
        user_email: user?.email || null,
      });
      setResult(data);
      // Default to top channel or keep current
      if (data?.overview?.top_channel?.name) {
        setSelectedChannel(data.overview.top_channel.name);
      }
    } catch (err) {
      console.error("Optimization failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // CSV export handler
  const handleExportCSV = () => {
    if (!result) return;
    const headers = ["Channel", "Share %", "Allocated Budget (INR)", "Avg CPC (INR)", "Estimated Clicks", "Cautious (+0.65x)", "Expected (1.00x)", "Optimistic (+1.45x)"];
    const rows = result.channels.map(c => [
      c.channel,
      `${c.share_pct}%`,
      c.amount,
      c.cpc || "N/A",
      c.clicks || "N/A",
      c.cautious_customers || "N/A",
      c.expected_customers || "N/A",
      c.optimistic_customers || "N/A",
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MarketOpt_${category.replace(/[^a-zA-Z0-9]/g, "_")}_Allocation.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const activeChannelDetail = result?.channels?.find(c => c.channel === selectedChannel) || result?.channels?.[0];

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[#F4F2EF]">
      {/* ------------------------------------------------------------- */}
      {/* LEFT COLUMN – INPUT SIDEBAR (~27% screen width, collapsible) */}
      {/* ------------------------------------------------------------- */}
      <aside
        className={`bg-[#242424] text-white flex flex-col border-r border-[#3D3D3D] transition-all duration-300 ease-in-out relative z-30 ${
          sidebarOpen ? "w-full md:w-[28%] min-w-[320px] max-w-[380px]" : "w-0 min-w-0 -translate-x-full md:translate-x-0 md:w-0 overflow-hidden border-none"
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-[#333333] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-gray-200">
              Campaign Parameters
            </h2>
            <p className="text-[11px] text-gray-400">Configure parameters & budget</p>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg bg-[#1F1F1F] hover:bg-[#333333] text-gray-300 hover:text-white transition"
            title="Collapse Sidebar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Input Form Fields */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
          {/* 1. Business Category */}
          <div>
            <label className="block text-gray-300 font-semibold mb-1.5">
              1. Business Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#1A1A1A] text-white border border-[#3D3D3D] rounded-xl px-3 py-2.5 text-xs font-medium focus:outline-none focus:border-[#B82035]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Marketing Budget */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-gray-300 font-semibold">
                2. Marketing Budget (₹)
              </label>
              <span className="text-[#E6475C] font-bold text-xs">{formatINR(budget)}</span>
            </div>
            <input
              type="number"
              min={10000}
              max={100000000}
              step={25000}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full bg-[#1A1A1A] text-white border border-[#3D3D3D] rounded-xl px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-[#B82035]"
            />
            {/* Quick Presets */}
            <div className="flex gap-1.5 mt-2">
              {[200000, 500000, 1000000, 2500000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setBudget(amt)}
                  className={`flex-1 py-1 rounded-md text-[10.5px] font-semibold border transition ${
                    budget === amt
                      ? "bg-[#B82035] text-white border-[#B82035]"
                      : "bg-[#1A1A1A] text-gray-400 border-[#333333] hover:text-white"
                  }`}
                >
                  {formatINR(amt).replace("₹", "₹")}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Budget Category (ONLY 3: Budget, Mid, Premium) */}
          <div>
            <label className="block text-gray-300 font-semibold mb-1.5">
              3. Budget Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {["Budget", "Mid", "Premium"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTier(t)}
                  className={`py-2 rounded-xl text-xs font-bold border transition ${
                    tier === t
                      ? "bg-[#B82035] text-white border-[#B82035] shadow-md shadow-[#B82035]/25"
                      : "bg-[#1A1A1A] text-gray-400 border-[#3D3D3D] hover:bg-[#2A2A2A] hover:text-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Media Type */}
          <div>
            <label className="block text-gray-300 font-semibold mb-1.5">
              4. Media Type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {["Digital-First", "Traditional-Mixed"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStyle(s)}
                  className={`py-2 px-2 text-center rounded-xl text-xs font-semibold border transition ${
                    style === s
                      ? "bg-[#B82035] text-white border-[#B82035]"
                      : "bg-[#1A1A1A] text-gray-400 border-[#3D3D3D] hover:bg-[#2A2A2A] hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#333333]">
            <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold block mb-2">
              Financial Baseline Inputs
            </span>

            {/* 5. Revenue Before Marketing */}
            <div className="mb-3">
              <label className="block text-gray-300 font-semibold mb-1">
                5. Revenue Before Marketing (₹)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={revBefore}
                onChange={(e) => setRevBefore(Number(e.target.value))}
                className="w-full bg-[#1A1A1A] text-white border border-[#3D3D3D] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#B82035]"
              />
            </div>

            {/* 6. Revenue After Marketing */}
            <div>
              <label className="block text-gray-300 font-semibold mb-1">
                6. Revenue After Marketing (₹)
              </label>
              <input
                type="number"
                min={0}
                step={50000}
                value={revAfter}
                onChange={(e) => setRevAfter(Number(e.target.value))}
                className="w-full bg-[#1A1A1A] text-white border border-[#3D3D3D] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#B82035]"
              />
            </div>
          </div>
        </div>

        {/* Prominent Optimize Budget Button */}
        <div className="p-4 border-t border-[#333333] bg-[#1E1E1E]">
          <button
            onClick={handleRunOptimization}
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-[#B82035] hover:bg-[#9B1B2D] text-white text-sm font-bold shadow-lg shadow-[#B82035]/35 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Processing Model...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Optimize Budget
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Floating Toggle Button when Sidebar is Collapsed */}
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="absolute top-20 left-4 z-40 p-2.5 rounded-xl bg-[#242424] text-white shadow-xl border border-[#3D3D3D] hover:bg-[#333333] transition flex items-center gap-2 text-xs font-bold"
          title="Open Input Sidebar"
        >
          <ChevronRight className="w-4 h-4 text-[#B82035]" />
          <span>Show Inputs</span>
        </button>
      )}

      {/* ------------------------------------------------------------- */}
      {/* RIGHT COLUMN – OUTPUT DASHBOARD (~72-75% screen width)        */}
      {/* ------------------------------------------------------------- */}
      <main className="flex-1 overflow-y-auto bg-[#F4F2EF] text-[#242424] p-4 sm:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[#E8E5DF]">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-[#242424]">
                  Marketing Optimization Dashboard
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E8E5DF] text-[#242424]">
                  {category}
                </span>
              </div>
              <p className="text-xs text-[#5A5A5A] mt-0.5">
                Data-driven channel allocation and predictive customer acquisition output
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCSV}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E8E5DF] hover:bg-[#F4F2EF] text-xs font-bold text-[#242424] shadow-sm transition"
              >
                <Download className="w-3.5 h-3.5 text-[#B82035]" />
                Export CSV Plan
              </button>
              <button
                onClick={handleRunOptimization}
                className="p-2 rounded-xl bg-white border border-[#E8E5DF] hover:bg-[#F4F2EF] text-[#242424] shadow-sm transition"
                title="Recalculate"
              >
                <RotateCcw className="w-4 h-4 text-[#5A5A5A]" />
              </button>
            </div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* SECTION 5: MARKETING OVERVIEW                                 */}
          {/* ------------------------------------------------------------- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: Total Marketing Budget */}
            <div className="bg-white rounded-2xl p-5 border border-[#E8E5DF] shadow-sm">
              <span className="text-[11px] uppercase tracking-wider text-[#5A5A5A] font-bold">
                Total Marketing Budget
              </span>
              <div className="text-2xl font-extrabold text-[#242424] mt-1.5">
                {formatINR(result?.overview?.total_budget || budget)}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#5A5A5A] mt-1 font-medium">
                <span className="w-2 h-2 rounded-full bg-[#B82035]"></span>
                {tier} Tier • {style}
              </div>
            </div>

            {/* Card 2: Top Performing Channel */}
            <div className="bg-white rounded-2xl p-5 border border-[#E8E5DF] shadow-sm">
              <span className="text-[11px] uppercase tracking-wider text-[#5A5A5A] font-bold">
                Top Performing Channel
              </span>
              <div className="text-2xl font-extrabold text-[#B82035] mt-1.5 flex items-center gap-2">
                {result?.overview?.top_channel?.name || "Instagram"}
              </div>
              <div className="text-xs text-[#5A5A5A] mt-1 font-medium">
                +{result?.overview?.top_channel?.expected_customers || 0} Expected Customers ({result?.overview?.top_channel?.share_pct}%)
              </div>
            </div>

            {/* Card 3: Total Predicted Clicks */}
            <div className="bg-white rounded-2xl p-5 border border-[#E8E5DF] shadow-sm">
              <span className="text-[11px] uppercase tracking-wider text-[#5A5A5A] font-bold">
                Total Predicted Clicks
              </span>
              <div className="text-2xl font-extrabold text-[#242424] mt-1.5">
                {formatCount(result?.overview?.total_clicks || 0)}
              </div>
              <div className="text-xs text-[#5A5A5A] mt-1 font-medium">
                Across all digital ad networks
              </div>
            </div>

            {/* Card 4: Expected New Customers */}
            <div className="bg-white rounded-2xl p-5 border border-[#E8E5DF] shadow-sm">
              <span className="text-[11px] uppercase tracking-wider text-[#5A5A5A] font-bold">
                Expected New Customers
              </span>
              <div className="text-2xl font-extrabold text-[#242424] mt-1.5">
                +{formatCount(result?.overview?.expected_customers || 0)}
              </div>
              <div className="text-xs text-[#5A5A5A] mt-1 font-medium">
                Conversion Base: {result?.overview?.effective_conversion_rate || 2.8}%
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* SECTION 6: CHANNEL ALLOCATION CARDS                           */}
          {/* IMPORTANT DISPLAY REQUIREMENT:                                */}
          {/* Outside cards show ONLY: 1. Name & Icon, 2. %, 3. Amount      */}
          {/* ------------------------------------------------------------- */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#242424]">
                  Channel Budget Allocation
                </h3>
                <p className="text-xs text-[#5A5A5A]">
                  Click any channel card below to expand its detailed calculation breakdown
                </p>
              </div>
              <span className="text-xs font-semibold text-[#5A5A5A]">
                6 Channels Active (100% Balanced)
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {result?.channels?.map((ch) => {
                const isSelected = selectedChannel === ch.channel;
                return (
                  <div
                    key={ch.channel}
                    onClick={() => setSelectedChannel(ch.channel)}
                    className={`cursor-pointer rounded-2xl p-4 transition-all duration-200 border text-center select-none ${
                      isSelected
                        ? "bg-[#242424] text-white border-[#242424] shadow-lg shadow-[#242424]/20 scale-[1.02]"
                        : "bg-white text-[#242424] border-[#E8E5DF] hover:border-[#B82035] hover:shadow-md"
                    }`}
                  >
                    {/* 1. Channel Name and Icon ONLY */}
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="p-1.5 rounded-lg bg-gray-100/50">
                        {renderChannelIcon(ch.channel, "w-4 h-4")}
                      </div>
                      <span className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-[#242424]"}`}>
                        {ch.channel}
                      </span>
                    </div>

                    {/* 2. Percentage of Total Budget Allocated ONLY */}
                    <div className={`text-xl font-extrabold tracking-tight ${isSelected ? "text-[#E6475C]" : "text-[#B82035]"}`}>
                      {ch.share_pct}%
                    </div>

                    {/* 3. Actual Amount Allocated to Channel ONLY */}
                    <div className={`text-xs font-semibold mt-1 ${isSelected ? "text-gray-300" : "text-[#5A5A5A]"}`}>
                      {formatINR(ch.amount)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* SECTION 7: INTERACTIVE CHANNEL CALCULATION PANEL              */}
          {/* Expands when individual channel is clicked                     */}
          {/* ------------------------------------------------------------- */}
          {activeChannelDetail && (
            <div className="bg-white rounded-2xl border border-[#E8E5DF] shadow-sm p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E8E5DF]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F2EF] flex items-center justify-center border border-[#E8E5DF]">
                    {renderChannelIcon(activeChannelDetail.channel, "w-5 h-5")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-extrabold text-[#242424]">
                        {activeChannelDetail.channel} Calculation Breakdown
                      </h4>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#B82035]/10 text-[#B82035]">
                        {activeChannelDetail.share_pct}% Share
                      </span>
                    </div>
                    <p className="text-xs text-[#5A5A5A] mt-0.5">
                      {activeChannelDetail.description}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-[#5A5A5A] font-semibold">Allocated Spend</span>
                  <div className="text-lg font-extrabold text-[#242424]">
                    {formatINR(activeChannelDetail.amount)}
                  </div>
                </div>
              </div>

              {/* Channel Calculation Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
                {/* Step 1: Budget & Traffic Formula */}
                <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A5A5A]">
                    Step 1: Traffic Estimation
                  </span>
                  <div className="mt-2 text-xs text-[#242424] space-y-1.5">
                    <div>
                      <span className="text-[#5A5A5A]">Average CPC: </span>
                      <span className="font-bold">
                        {activeChannelDetail.cpc ? `₹${activeChannelDetail.cpc.toFixed(2)}` : "Offline Print (No CPC)"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#5A5A5A]">Formula: </span>
                      <span className="font-mono text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E8E5DF]">
                        Spend ÷ Average CPC
                      </span>
                    </div>
                    <div className="pt-1 text-sm font-extrabold text-[#242424]">
                      {activeChannelDetail.clicks ? `${activeChannelDetail.clicks.toLocaleString()} Paid Clicks` : "Circulation Reach"}
                    </div>
                  </div>
                </div>

                {/* Step 2: Conversion Assumption */}
                <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A5A5A]">
                    Step 2: Conversion Assumption
                  </span>
                  <div className="mt-2 text-xs text-[#242424] space-y-1.5">
                    <div>
                      <span className="text-[#5A5A5A]">Category Benchmark: </span>
                      <span className="font-bold">{category}</span>
                    </div>
                    <div>
                      <span className="text-[#5A5A5A]">Effective CVR: </span>
                      <span className="font-bold text-[#B82035]">{activeChannelDetail.effective_cvr}%</span>
                    </div>
                    <p className="text-[11px] text-[#5A5A5A] leading-tight">
                      Derived from historical conversion telemetry adjusted for {tier} budget category.
                    </p>
                  </div>
                </div>

                {/* Step 3: Expected Outcome */}
                <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5A5A5A]">
                    Step 3: Expected Acquisition
                  </span>
                  <div className="mt-2 text-xs text-[#242424] space-y-1.5">
                    <div>
                      <span className="text-[#5A5A5A]">Expected Acquisition: </span>
                      <span className="font-extrabold text-sm text-[#242424]">
                        {activeChannelDetail.expected_customers ? `+${activeChannelDetail.expected_customers} customers` : "Brand Equity Reach"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#5A5A5A]">Formula: </span>
                      <span className="font-mono text-[11px] bg-white px-1.5 py-0.5 rounded border border-[#E8E5DF]">
                        Clicks × Conversion Rate
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5A5A5A] leading-tight">
                      Likely customer conversion without double-counting across touchpoints.
                    </p>
                  </div>
                </div>
              </div>

              {/* Three Probability Scenarios (Cautious, Expected, Optimistic) */}
              {activeChannelDetail.clicks && (
                <div className="mt-5 pt-4 border-t border-[#E8E5DF]">
                  <span className="text-xs font-bold text-[#242424] block mb-2">
                    Customer Growth Prediction Under 3 Probability Scenarios
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Cautious */}
                    <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-800">Cautious (0.65x)</span>
                        <span className="text-[10.5px] text-amber-700">Conservative</span>
                      </div>
                      <div className="text-lg font-extrabold text-amber-900 mt-1">
                        +{activeChannelDetail.cautious_customers} Customers
                      </div>
                      <p className="text-[10.5px] text-amber-700 mt-0.5">
                        Lower conversion assumption for competitive headwinds.
                      </p>
                    </div>

                    {/* Expected */}
                    <div className="p-3 rounded-xl bg-[#B82035]/5 border border-[#B82035]/20">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#B82035]">Expected (1.00x)</span>
                        <span className="text-[10.5px] text-[#B82035] font-semibold">Most Likely</span>
                      </div>
                      <div className="text-lg font-extrabold text-[#B82035] mt-1">
                        +{activeChannelDetail.expected_customers} Customers
                      </div>
                      <p className="text-[10.5px] text-[#5A5A5A] mt-0.5">
                        Historical conversion rate under standard campaign pacing.
                      </p>
                    </div>

                    {/* Optimistic */}
                    <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-emerald-800">Optimistic (1.45x)</span>
                        <span className="text-[10.5px] text-emerald-700">Favourable</span>
                      </div>
                      <div className="text-lg font-extrabold text-emerald-900 mt-1">
                        +{activeChannelDetail.optimistic_customers} Customers
                      </div>
                      <p className="text-[10.5px] text-emerald-700 mt-0.5">
                        Higher conversion assumption for strong creative & offer market fit.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ------------------------------------------------------------- */}
          {/* SECTION 8: TOTAL CUSTOMER GROWTH PREDICTION                   */}
          {/* ------------------------------------------------------------- */}
          <div className="bg-[#242424] text-white rounded-2xl p-6 shadow-sm border border-[#3D3D3D]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B82035]">
                  Aggregated Customer Acquisition Range
                </span>
                <h3 className="text-lg font-extrabold text-white mt-1">
                  Total Predicted Increase Across All Channels
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  Calculated strictly across channels without platform duplication or double-counting.
                </p>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center sm:text-right">
                  <div className="text-xs text-gray-400">Cautious</div>
                  <div className="text-base font-bold text-amber-400">
                    +{result?.overview?.cautious_customers || 0}
                  </div>
                </div>
                <div className="text-center sm:text-right">
                  <div className="text-xs text-gray-300">Expected (Target)</div>
                  <div className="text-2xl font-extrabold text-[#E6475C]">
                    +{result?.overview?.expected_customers || 0}
                  </div>
                </div>
                <div className="text-center sm:text-right">
                  <div className="text-xs text-gray-400">Optimistic</div>
                  <div className="text-base font-bold text-emerald-400">
                    +{result?.overview?.optimistic_customers || 0}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------- */}
          {/* SECTION 9: REVENUE & ROI ANALYSIS PANEL                       */}
          {/* IMPORTANT UI REQUIREMENT:                                     */}
          {/* Dedicated section below channel allocation and prediction.    */}
          {/* Do NOT display formulas. ONLY clean metric cards.             */}
          {/* ROAS and ROI treated as different metrics.                     */}
          {/* ------------------------------------------------------------- */}
          <div className="bg-white rounded-2xl border border-[#E8E5DF] shadow-sm p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E5DF] mb-5">
              <div>
                <h3 className="text-base font-extrabold text-[#242424]">
                  Revenue & ROI Analysis
                </h3>
                <p className="text-xs text-[#5A5A5A] mt-0.5">
                  Financial impact evaluation derived from baseline revenue and allocated marketing expenditure
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                {result?.revenue_analysis?.revenue_growth_pct >= 0 ? "+" : ""}
                {result?.revenue_analysis?.revenue_growth_pct}% Revenue Growth
              </span>
            </div>

            {/* Exactly 6 Separate Professional Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {/* Card 1: Revenue Before Marketing */}
              <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                <div className="text-[11px] font-bold text-[#5A5A5A]">
                  Revenue Before Marketing
                </div>
                <div className="text-base font-extrabold text-[#242424] mt-2">
                  {formatINR(result?.revenue_analysis?.revenue_before || revBefore)}
                </div>
              </div>

              {/* Card 2: Revenue After Marketing */}
              <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                <div className="text-[11px] font-bold text-[#5A5A5A]">
                  Revenue After Marketing
                </div>
                <div className="text-base font-extrabold text-[#242424] mt-2">
                  {formatINR(result?.revenue_analysis?.revenue_after || revAfter)}
                </div>
              </div>

              {/* Card 3: Revenue Increase */}
              <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                <div className="text-[11px] font-bold text-[#5A5A5A]">
                  Revenue Increase
                </div>
                <div className="text-base font-extrabold text-emerald-700 mt-2">
                  {result?.revenue_analysis?.revenue_increase >= 0 ? "+" : ""}
                  {formatINR(result?.revenue_analysis?.revenue_increase || 0)}
                </div>
              </div>

              {/* Card 4: Revenue Growth Percentage */}
              <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                <div className="text-[11px] font-bold text-[#5A5A5A]">
                  Revenue Growth
                </div>
                <div className="text-base font-extrabold text-emerald-700 mt-2">
                  {result?.revenue_analysis?.revenue_growth_pct >= 0 ? "+" : ""}
                  {result?.revenue_analysis?.revenue_growth_pct}%
                </div>
              </div>

              {/* Card 5: ROAS */}
              <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                <div className="text-[11px] font-bold text-[#5A5A5A]">
                  ROAS
                </div>
                <div className="text-base font-extrabold text-[#B82035] mt-2">
                  {result?.revenue_analysis?.roas}x
                </div>
              </div>

              {/* Card 6: ROI */}
              <div className="p-4 rounded-xl bg-[#F4F2EF] border border-[#E8E5DF]">
                <div className="text-[11px] font-bold text-[#5A5A5A]">
                  ROI
                </div>
                <div className="text-base font-extrabold text-[#242424] mt-2">
                  {result?.revenue_analysis?.roi_pct}%
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
