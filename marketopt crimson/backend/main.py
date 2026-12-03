"""
MarketOpt FastAPI Application Server
Provides RESTful endpoints for marketing optimization, ML predictions,
Supabase authentication, and administrator telemetry.
"""

from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any

from dataset import (
    CATEGORIES,
    TIERS,
    STYLES,
    CHANNELS,
    CHANNEL_METRICS,
    CATEGORY_CONVERSION_RATES,
    TIER_CONVERSION_MODIFIERS,
    SCENARIO_MULTIPLIERS,
)
from optimizer import MarketOptimizer
from supabase_client import SupabaseService

app = FastAPI(
    title="MarketOpt Intelligent Optimization API",
    description="Backend API for MarketOpt Marketing Budget Optimization and ROI Prediction SaaS",
    version="2.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

optimizer = MarketOptimizer.get_instance()
supabase_service = SupabaseService.get_instance()

# -----------------------------------------------------------------------------
# Request & Response Schemas
# -----------------------------------------------------------------------------
class OptimizeRequest(BaseModel):
    category: str = Field(default="Clothing & Fashion")
    budget: float = Field(default=500000, ge=1000)
    tier: str = Field(default="Mid", description="Budget category: Budget, Mid, or Premium")
    style: str = Field(default="Digital-First", description="Media type: Digital-First or Traditional-Mixed")
    revenue_before: float = Field(default=1500000, ge=0)
    revenue_after: float = Field(default=2750000, ge=0)
    user_email: Optional[str] = None

class LoginRequest(BaseModel):
    email: str
    password: str

class SignUpRequest(BaseModel):
    full_name: str
    email: str
    password: str

class UpdateCpcRequest(BaseModel):
    channel: str
    cpc: float

# -----------------------------------------------------------------------------
# Endpoints
# -----------------------------------------------------------------------------
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "MarketOpt SaaS API",
        "version": "2.0.0",
        "supabase_connected": supabase_service.client is not None
    }

@app.get("/api/meta")
def get_metadata():
    return {
        "categories": CATEGORIES,
        "tiers": TIERS,
        "styles": STYLES,
        "channels": CHANNELS,
        "channel_metrics": CHANNEL_METRICS,
        "category_conversion_rates": CATEGORY_CONVERSION_RATES,
        "tier_conversion_modifiers": TIER_CONVERSION_MODIFIERS,
        "scenario_multipliers": SCENARIO_MULTIPLIERS,
    }

@app.post("/api/optimize")
def run_optimization(payload: OptimizeRequest):
    try:
        results = optimizer.optimize(
            category=payload.category,
            budget=payload.budget,
            tier=payload.tier,
            style=payload.style,
            revenue_before=payload.revenue_before,
            revenue_after=payload.revenue_after,
        )

        # Store to user history if email provided
        if payload.user_email:
            supabase_service.record_optimization({
                "user_email": payload.user_email,
                "category": payload.category,
                "budget": payload.budget,
                "tier": payload.tier,
                "style": payload.style,
                "top_channel": results["overview"]["top_channel"]["name"],
                "expected_customers": results["overview"]["expected_customers"],
                "roas": results["revenue_analysis"]["roas"],
            })

        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Optimization error: {str(e)}")

@app.post("/api/auth/login")
def auth_login(payload: LoginRequest):
    try:
        res = supabase_service.sign_in(payload.email, payload.password)
        return res
    except ValueError as ve:
        raise HTTPException(status_code=401, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/auth/signup")
def auth_signup(payload: SignUpRequest):
    try:
        res = supabase_service.sign_up(payload.full_name, payload.email, payload.password)
        return res
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/admin/overview")
def admin_overview():
    users = supabase_service.get_all_users()
    history = supabase_service.get_history()
    analytics = supabase_service.get_platform_analytics()
    return {
        "users": users,
        "history": history,
        "analytics": analytics,
        "dataset_benchmarks": {
            "channels": CHANNEL_METRICS,
            "category_conversion_rates": CATEGORY_CONVERSION_RATES,
        }
    }

@app.post("/api/admin/update-cpc")
def admin_update_cpc(payload: UpdateCpcRequest):
    if payload.channel not in CHANNEL_METRICS:
        raise HTTPException(status_code=404, detail="Channel not found")
    CHANNEL_METRICS[payload.channel]["cpc"] = payload.cpc
    return {"message": f"Updated CPC for {payload.channel} to ₹{payload.cpc}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
