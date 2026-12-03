# 📈 MarketOpt – Intelligent Marketing Budget Optimization and ROI Prediction System

**Developed by:** Lithish Balaji  
**Architecture:** Independent Commercial SaaS Platform  
**Frontend:** Next.js 14, React 18, Tailwind CSS  
**Backend:** Python 3.12, FastAPI, scikit-learn (KNN Regressor), pandas, numpy  
**Database & Auth:** Supabase PostgreSQL & Supabase Auth  

---

## 🌟 1. Project Overview

**MarketOpt** is an intelligent marketing analytics and decision intelligence SaaS platform designed to help companies, businesses, and marketing teams make high-impact decisions about their advertising budgets.

Rather than providing arbitrary percentage estimates, MarketOpt calculates the optimal multi-channel allocation, estimates paid traffic using empirical platform Cost-Per-Click (CPC) benchmarks, forecasts customer acquisition under three probability scenarios (**Cautious**, **Expected**, **Optimistic**), and computes financial returns (**ROAS** and **ROI**).

### Design System (Strict 60–30–10 Rule)
- **60% Off-white (`#F4F2EF`)**: Primary dashboard background, light surfaces, and card panels.
- **30% Charcoal Black (`#242424`)**: Input sidebar, landing page canvas, headers, and navigation bars.
- **10% Crimson Red (`#B82035`)**: Primary action buttons ("Optimize Budget", "Launch Optimization"), top highlights, active channel states, and badges.

---

## 🖥️ 2. Website Structure

MarketOpt is organized into two primary screens:

### Screen 1: Landing Page
- **Hero Heading**: `Make Every Marketing Rupee Count.`
- **Supporting Description**: *"Intelligent marketing budget optimization and ROI prediction for smarter business growth."*
- **Four Capabilities**:
  1. *Intelligent Budget Allocation*
  2. *Marketing Performance Prediction*
  3. *Customer Growth Forecasting*
  4. *Revenue and ROAS Analysis*
- **Interactive Visualization**: Live channel allocation curve and expected yield simulation.
- **Primary CTA**: `Launch Optimization` button taking visitors to the dashboard.

### Screen 2: Main Optimization Dashboard
- **Left Column – Input Sidebar (~27% screen width)**:
  - Collapsible with arrow toggle.
  - 1. Business Category (10 real-world industry verticals)
  - 2. Marketing Budget (in ₹ INR, with presets)
  - 3. Budget Category (**Budget**, **Mid**, **Premium** only)
  - 4. Media Type (*Digital-First*, *Traditional-Mixed*)
  - 5. Revenue Before Marketing (₹)
  - 6. Revenue After Marketing (₹)
  - Prominent **Optimize Budget** button in Crimson Red.
- **Right Column – Output Dashboard (~73% screen width)**:
  - **Marketing Overview**: 4 metric cards (Total Budget, Top Performing Channel, Total Predicted Clicks, Expected New Customers).
  - **Channel Allocation Cards**: Outside cards show **ONLY**:
    1. Channel name & icon
    2. Percentage of total budget allocated
    3. Actual allocated amount (₹)
  - **Interactive Calculation Panels**: Clicking any channel reveals its step-by-step breakdown:
    - `Estimated Clicks = Allocated Budget / Average CPC`
    - `New Customers = Clicks × Effective Conversion Rate`
    - Cautious (0.65x), Expected (1.00x), and Optimistic (1.45x) customer growth.
  - **Revenue & ROI Analysis**: Dedicated financial panel with 6 clean metric cards:
    - Revenue Before Marketing
    - Revenue After Marketing
    - Revenue Increase
    - Revenue Growth Percentage
    - ROAS (Return On Ad Spend)
    - ROI (Net Return On Investment)
  - **Export Feature**: Download complete allocation plan as CSV.

### Admin Console (Same Website URL)
- Built-in administrator console accessible on the same URL for users with `admin` role or Master Owner bypass (`owner` / `Owner@123`).
- View registered customers, inspect dataset benchmarks, monitor platform analytics, and update live CPC benchmarks.

---

## 🧠 3. Dataset & Industry Logic

The optimization model uses vertical-specific benchmarks:
- **Clothing & Fashion**: Prioritizes **Instagram** (36%) and **Influencer Collaborations** (24%) with a 2.8% base CVR.
- **Hotels & Hospitality**: Prioritizes **Instagram** (36%) and **Google Ads** (24%) with a 2.2% base CVR.
- **Software / SaaS**: Prioritizes **Google Ads** (38%) and **YouTube** (22%) with a 2.0% base CVR.
- **Real Estate**: Prioritizes **Google Ads** (30%), **Facebook** (24%), and **Newspaper** (20%) with high offline trust.
- **Tourism & Travel**: Prioritizes **Instagram** (32%), **Google Ads** (24%), and **YouTube** (22%).
- **Restaurant & Food**: Prioritizes **Instagram** (36%), **Facebook** (20%), and **Influencer Food Creators** (18%).

---

## ⚡ 4. How to Run Locally

### One-Click Launch (Windows)
Double-click:
```bat
run_marketopt.bat
```
This automatically starts both the FastAPI backend on `http://127.0.0.1:8000` and the Next.js frontend on `http://localhost:3000`.

### Manual Launch

#### Terminal 1: Backend API
```powershell
cd backend
py -m pip install -r requirements.txt
py -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

#### Terminal 2: Frontend
```powershell
cd frontend
npm install
npm run dev
```

Open your browser at **`http://localhost:3000`**.

---

## 🔐 5. Supabase Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** and run the contents of `supabase_schema.sql`.
3. Set your environment variables in `.env`:
```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-supabase-anon-key
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```
*(Note: MarketOpt includes a resilient fallback store so it works smoothly even before Supabase keys are configured).*

---

## 🚀 6. Production Deployment

- **Frontend (Vercel)**:
  - Connect your GitHub repository to Vercel.
  - Set Root Directory to `frontend`.
  - Set Environment Variable `NEXT_PUBLIC_API_URL` to your production backend URL.
  - Deploy.
- **Backend (Render / Railway / AWS EC2)**:
  - Deploy `backend/` with start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`.
  - Add your custom domain in your DNS provider (Cloudflare, GoDaddy, etc.).
