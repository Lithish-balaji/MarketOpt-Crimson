"""
MarketOpt Machine Learning Budget Optimization & Prediction Engine
Uses K-Nearest Neighbors Regression trained on cross-industry benchmarks to predict
optimal budget splits and scenario-based customer acquisition outcomes.
"""

from typing import Dict, Any, List, Optional
import numpy as np
import pandas as pd
from sklearn.neighbors import KNeighborsRegressor

from dataset import (
    CHANNELS,
    CATEGORIES,
    TIERS,
    STYLES,
    BASE_DISTRIBUTION,
    STYLE_MULTIPLIERS,
    TIER_MULTIPLIERS,
    CHANNEL_METRICS,
    CATEGORY_CONVERSION_RATES,
    TIER_CONVERSION_MODIFIERS,
    SCENARIO_MULTIPLIERS,
)

class MarketOptimizer:
    _instance: Optional["MarketOptimizer"] = None

    def __init__(self):
        self.model = None
        self.feature_columns: List[str] = []
        self._build_and_train_model()

    @classmethod
    def get_instance(cls) -> "MarketOptimizer":
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def _build_and_train_model(self):
        rng = np.random.default_rng(42)
        training_rows = []

        for category in CATEGORIES:
            base_vec = np.array(BASE_DISTRIBUTION[category], dtype=float)
            for tier in TIERS:
                t_vec = np.array(TIER_MULTIPLIERS[tier], dtype=float)
                for style in STYLES:
                    s_vec = np.array(STYLE_MULTIPLIERS[style], dtype=float)

                    # Compute baseline product
                    comp_vec = base_vec * t_vec * s_vec
                    comp_vec = (comp_vec / comp_vec.sum()) * 100.0

                    # Generate synthetic variance points around benchmark
                    for _ in range(16):
                        noisy = np.clip(comp_vec + rng.normal(0, 0.45, len(comp_vec)), 0.5, None)
                        noisy = (noisy / noisy.sum()) * 100.0
                        training_rows.append([category, tier, style, *noisy])

        df_train = pd.DataFrame(training_rows, columns=["category", "tier", "style", *CHANNELS])
        features_encoded = pd.get_dummies(df_train[["category", "tier", "style"]]).astype(float)
        self.feature_columns = list(features_encoded.columns)

        # KNeighborsRegressor with k=8 neighbors
        self.model = KNeighborsRegressor(n_neighbors=8, weights="distance")
        self.model.fit(features_encoded, df_train[CHANNELS])

    def optimize(
        self,
        category: str,
        budget: float,
        tier: str,
        style: str,
        revenue_before: float = 0.0,
        revenue_after: float = 0.0,
    ) -> Dict[str, Any]:
        """
        Run full budget allocation and ROI prediction.
        """
        # Fallbacks for safety
        if category not in CATEGORIES:
            category = CATEGORIES[0]
        if tier not in TIERS:
            tier = "Mid"
        if style not in STYLES:
            style = "Digital-First"
        budget = max(1000.0, float(budget))
        revenue_before = max(0.0, float(revenue_before))
        revenue_after = max(0.0, float(revenue_after))

        # Build feature vector
        row = pd.DataFrame([{col: 0.0 for col in self.feature_columns}])
        for key in (f"category_{category}", f"tier_{tier}", f"style_{style}"):
            if key in row.columns:
                row.loc[0, key] = 1.0

        raw_pred = self.model.predict(row)[0]
        raw_pred = np.clip(raw_pred, 0.5, None)
        pct_shares = (raw_pred / raw_pred.sum()) * 100.0

        # Exact budget allocation in whole rupees
        allocated_amounts = np.round((pct_shares / 100.0) * budget).astype(int)
        difference = int(round(budget)) - int(allocated_amounts.sum())
        # Allocate rounding difference to the channel with the largest share
        allocated_amounts[np.argmax(allocated_amounts)] += difference

        # Base conversion rate for this business category & budget tier
        effective_cvr = CATEGORY_CONVERSION_RATES.get(category, 0.02) * TIER_CONVERSION_MODIFIERS.get(tier, 1.0)

        channel_breakdowns = []
        total_clicks = 0
        total_cautious_customers = 0.0
        total_expected_customers = 0.0
        total_optimistic_customers = 0.0

        for idx, ch in enumerate(CHANNELS):
            share = round(float(pct_shares[idx]), 1)
            amount = int(allocated_amounts[idx])
            metrics = CHANNEL_METRICS[ch]
            cpc = metrics["cpc"]

            if cpc is not None and cpc > 0:
                clicks = int(round(amount / cpc))
                cautious = round(clicks * effective_cvr * SCENARIO_MULTIPLIERS["Cautious"], 1)
                expected = round(clicks * effective_cvr * SCENARIO_MULTIPLIERS["Expected"], 1)
                optimistic = round(clicks * effective_cvr * SCENARIO_MULTIPLIERS["Optimistic"], 1)

                total_clicks += clicks
                total_cautious_customers += cautious
                total_expected_customers += expected
                total_optimistic_customers += optimistic
            else:
                clicks = None
                cautious = None
                expected = None
                optimistic = None

            channel_breakdowns.append({
                "channel": ch,
                "share_pct": share,
                "amount": amount,
                "icon": metrics["icon"],
                "type": metrics["type"],
                "description": metrics["description"],
                "cpc": cpc,
                "clicks": clicks,
                "effective_cvr": round(effective_cvr * 100, 2),
                "cautious_customers": cautious,
                "expected_customers": expected,
                "optimistic_customers": optimistic,
                # Clear step-by-step formula breakdown dictionary for the modal / calculation panel
                "calculation_steps": {
                    "step1_budget": {
                        "title": "Budget Allocation",
                        "formula": f"Total Budget (₹{int(budget):,}) × {share}%",
                        "result": f"₹{amount:,}"
                    },
                    "step2_clicks": {
                        "title": "Estimated Paid Clicks" if cpc else "Offline Medium Reach",
                        "formula": f"Allocated Budget (₹{amount:,}) ÷ Average CPC (₹{cpc:.2f})" if cpc else "Offline circulation & print readership",
                        "result": f"{clicks:,} Clicks" if clicks is not None else "Print Brand Exposure"
                    },
                    "step3_conversion": {
                        "title": f"Category Benchmark Conversion Rate ({category})",
                        "formula": f"Base {CATEGORY_CONVERSION_RATES.get(category, 0.02)*100:.2f}% × Tier Modifier {TIER_CONVERSION_MODIFIERS.get(tier, 1.0):.2f}x",
                        "result": f"{effective_cvr*100:.2f}%"
                    },
                    "step4_scenarios": {
                        "title": "Customer Acquisition Forecasting",
                        "cautious": f"{clicks:,} clicks × {effective_cvr*100:.2f}% × 0.65x = +{cautious} customers" if clicks else "N/A",
                        "expected": f"{clicks:,} clicks × {effective_cvr*100:.2f}% × 1.00x = +{expected} customers" if clicks else "N/A",
                        "optimistic": f"{clicks:,} clicks × {effective_cvr*100:.2f}% × 1.45x = +{optimistic} customers" if clicks else "N/A",
                    }
                }
            })

        # Identify top performing channel using predicted expected customer acquisition
        # For non-digital or zero, fallback to highest spend
        digital_channels = [c for c in channel_breakdowns if c["expected_customers"] is not None]
        if digital_channels:
            top_channel_obj = max(digital_channels, key=lambda c: c["expected_customers"])
        else:
            top_channel_obj = max(channel_breakdowns, key=lambda c: c["amount"])

        # Revenue and ROI Analysis calculations
        revenue_increase = revenue_after - revenue_before
        revenue_growth_pct = (revenue_increase / revenue_before * 100.0) if revenue_before > 0 else 0.0
        roas = (revenue_increase / budget) if budget > 0 else 0.0
        # ROI = Net Return on Investment = (Net Gain - Cost) / Cost
        # Here Net Gain attributed to marketing = revenue_increase
        # ROI % = ((revenue_increase - budget) / budget) * 100%
        roi_pct = ((revenue_increase - budget) / budget * 100.0) if budget > 0 else 0.0

        return {
            "inputs": {
                "category": category,
                "budget": int(budget),
                "tier": tier,
                "style": style,
                "revenue_before": int(revenue_before),
                "revenue_after": int(revenue_after),
            },
            "overview": {
                "total_budget": int(budget),
                "top_channel": {
                    "name": top_channel_obj["channel"],
                    "share_pct": top_channel_obj["share_pct"],
                    "amount": top_channel_obj["amount"],
                    "expected_customers": top_channel_obj["expected_customers"],
                    "icon": top_channel_obj["icon"],
                },
                "total_clicks": total_clicks,
                "expected_customers": round(total_expected_customers, 1),
                "cautious_customers": round(total_cautious_customers, 1),
                "optimistic_customers": round(total_optimistic_customers, 1),
                "effective_conversion_rate": round(effective_cvr * 100, 2),
            },
            "channels": channel_breakdowns,
            "revenue_analysis": {
                "revenue_before": int(revenue_before),
                "revenue_after": int(revenue_after),
                "revenue_increase": int(revenue_increase),
                "revenue_growth_pct": round(revenue_growth_pct, 2),
                "roas": round(roas, 2),
                "roi_pct": round(roi_pct, 1),
            }
        }
