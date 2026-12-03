"""
MarketOpt - Core Dataset and Benchmarks
Defines marketing channels, business categories, conversion baselines, CPC rates,
budget tier modifiers, media strategy multipliers, and scenario parameters.
"""

from typing import Dict, Any, List

# Supported Marketing Platforms
CHANNELS: List[str] = [
    "Google Ads",
    "Instagram",
    "YouTube",
    "Facebook",
    "Influencer",
    "Newspaper"
]

# Business Categories
CATEGORIES: List[str] = [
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
]

# Strictly 3 Budget Categories as required by prompt
TIERS: List[str] = ["Budget", "Mid", "Premium"]

# Media Types
STYLES: List[str] = ["Digital-First", "Traditional-Mixed"]

# Baseline distribution matrix (sums to 100 for each category)
# Order aligns with CHANNELS: [Google Ads, Instagram, YouTube, Facebook, Influencer, Newspaper]
# Built with market-realistic logic:
# - Clothing: Heavy on Instagram (36%) and Influencers (24%)
# - Hotels: Heavy on Instagram (36%), Google Ads (24%), YouTube (18%)
# - Tourism: High Instagram (32%), Google Ads (24%), YouTube (22%)
# - Software/SaaS: High Google Ads (38%), YouTube (22%), Facebook/LinkedIn (18%), Influencer (12%)
# - Real Estate: High Google Ads (30%), Facebook (24%), Newspaper (20%)
# - Restaurant: High Instagram (36%), Facebook (22%), Influencer (18%)
# - Electronics: High YouTube (30%), Google Ads (26%), Instagram (18%)
# - FMCG: Instagram (24%), Facebook (22%), YouTube (18%), Newspaper (14%)
# - Healthcare: Google Ads (36%), Facebook (24%), YouTube (18%)
# - Education: Google Ads (34%), YouTube (26%), Facebook (20%)
BASE_DISTRIBUTION: Dict[str, List[float]] = {
    "Clothing & Fashion":      [14.0, 36.0, 10.0, 14.0, 24.0,  2.0],
    "Hotels & Hospitality":   [24.0, 36.0, 18.0, 14.0,  6.0,  2.0],
    "Tourism & Travel":        [24.0, 32.0, 22.0, 14.0,  6.0,  2.0],
    "Restaurant & Food":       [14.0, 36.0,  8.0, 20.0, 18.0,  4.0],
    "Software / SaaS":         [38.0, 10.0, 22.0, 16.0, 12.0,  2.0],
    "Real Estate":             [30.0, 10.0, 12.0, 24.0,  4.0, 20.0],
    "Electronics & Tech":      [26.0, 18.0, 30.0, 14.0, 10.0,  2.0],
    "FMCG (Food & Beverages)": [14.0, 24.0, 18.0, 20.0, 10.0, 14.0],
    "Healthcare & Wellness":   [36.0, 14.0, 18.0, 22.0,  4.0,  6.0],
    "Education & EdTech":      [34.0, 14.0, 24.0, 20.0,  4.0,  4.0],
}

# Style Multipliers: adjusts distribution based on media type
# Order: [Google Ads, Instagram, YouTube, Facebook, Influencer, Newspaper]
STYLE_MULTIPLIERS: Dict[str, List[float]] = {
    "Digital-First":     [1.05, 1.10, 1.05, 1.05, 1.15, 0.15],
    "Traditional-Mixed": [0.95, 0.90, 0.90, 0.95, 0.70, 2.50],
}

# Tier Multipliers: adjusts distribution based on Budget tier
# Budget: Focus on fast-converting performance ads (Search, Social feeds)
# Mid: Balanced default
# Premium: Higher allocation to premium brand channels (YouTube, Influencers, Print)
TIER_MULTIPLIERS: Dict[str, List[float]] = {
    "Budget":  [1.10, 1.05, 0.90, 1.10, 0.85, 0.50],
    "Mid":     [1.00, 1.00, 1.00, 1.00, 1.00, 1.00],
    "Premium": [0.95, 1.05, 1.15, 0.95, 1.25, 1.20],
}

# Channel Metrics & Realistic CPC benchmarks (INR)
CHANNEL_METRICS: Dict[str, Dict[str, Any]] = {
    "Google Ads": {
        "cpc": 28.0,
        "icon": "Search",
        "description": "High-intent keyword and shopping queries with direct purchase motivation.",
        "type": "Digital Performance"
    },
    "Instagram": {
        "cpc": 14.0,
        "icon": "Instagram",
        "description": "Reels, stories, and curated visual showcases driving lifestyle discovery.",
        "type": "Social & Visual Discovery"
    },
    "YouTube": {
        "cpc": 12.0,
        "icon": "Youtube",
        "description": "In-stream video ads, reviews, and high-retention product demonstrations.",
        "type": "Video Content & Consideration"
    },
    "Facebook": {
        "cpc": 11.0,
        "icon": "Facebook",
        "description": "Hyper-targeted demographic feeds, community engagement, and retargeting.",
        "type": "Paid Social & Retargeting"
    },
    "Influencer": {
        "cpc": 22.0,
        "icon": "Sparkles",
        "description": "Trusted creator endorsements, social proof, and referral conversions.",
        "type": "Creator Partnerships"
    },
    "Newspaper": {
        "cpc": None,
        "icon": "Newspaper",
        "description": "High-credibility offline regional circulation, weekend inserts, and brand equity.",
        "type": "Traditional Print Reach"
    }
}

# Base conversion rates per business category (historical industry averages)
CATEGORY_CONVERSION_RATES: Dict[str, float] = {
    "Clothing & Fashion":      0.028,  # 2.8%
    "Hotels & Hospitality":   0.022,  # 2.2%
    "Tourism & Travel":        0.018,  # 1.8%
    "Restaurant & Food":       0.042,  # 4.2%
    "Software / SaaS":         0.020,  # 2.0%
    "Real Estate":             0.006,  # 0.6%
    "Electronics & Tech":      0.016,  # 1.6%
    "FMCG (Food & Beverages)": 0.034,  # 3.4%
    "Healthcare & Wellness":   0.024,  # 2.4%
    "Education & EdTech":      0.021,  # 2.1%
}

# Tier conversion modifiers (Premium products have lower volume but higher ticket size)
TIER_CONVERSION_MODIFIERS: Dict[str, float] = {
    "Budget":  1.15,
    "Mid":     1.00,
    "Premium": 0.85
}

# Customer acquisition scenario multipliers
SCENARIO_MULTIPLIERS: Dict[str, float] = {
    "Cautious":   0.65,
    "Expected":   1.00,
    "Optimistic": 1.45
}
