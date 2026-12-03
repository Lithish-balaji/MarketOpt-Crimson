-- ==============================================================================
-- MarketOpt SaaS - Supabase PostgreSQL Database Schema
-- Run this script in your Supabase SQL Editor
-- ==============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. User Roles Table
CREATE TABLE IF NOT EXISTS public.user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin', 'analyst')),
    plan TEXT NOT NULL DEFAULT 'Starter' CHECK (plan IN ('Starter', 'Growth Pro', 'Enterprise')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own role"
ON public.user_roles FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Admins have full access to user_roles"
ON public.user_roles FOR ALL
USING (EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_roles.user_id = auth.uid() AND user_roles.role = 'admin'
));

-- 3. Business Categories Benchmarks Table
CREATE TABLE IF NOT EXISTS public.business_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    base_cvr NUMERIC(6,4) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed initial categories
INSERT INTO public.business_categories (name, base_cvr, description) VALUES
('Clothing & Fashion', 0.0280, 'Lifestyle apparel, accessories, and D2C brands'),
('Hotels & Hospitality', 0.0220, 'Luxury resorts, boutique stays, and hospitality chains'),
('Tourism & Travel', 0.0180, 'Travel agencies, booking aggregators, and holiday packages'),
('Restaurant & Food', 0.0420, 'Casual dining, cloud kitchens, and gourmet bistros'),
('Software / SaaS', 0.0200, 'B2B subscription software, cloud tools, and enterprise tech'),
('Real Estate', 0.0060, 'Residential housing developments and commercial real estate'),
('Electronics & Tech', 0.0160, 'Consumer gadgets, hardware devices, and tech accessories'),
('FMCG (Food & Beverages)', 0.0340, 'Fast-moving consumer packaged foods and beverages'),
('Healthcare & Wellness', 0.0240, 'Clinics, diagnostic centers, wellness spas, and health supplements'),
('Education & EdTech', 0.0210, 'Online courses, tutoring platforms, and educational institutions')
ON CONFLICT (name) DO NOTHING;

-- 4. Channel CPC Benchmarks Table
CREATE TABLE IF NOT EXISTS public.platform_cpc (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform TEXT NOT NULL UNIQUE,
    avg_cpc NUMERIC(10,2),
    channel_type TEXT NOT NULL,
    icon_name TEXT NOT NULL,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO public.platform_cpc (platform, avg_cpc, channel_type, icon_name, description) VALUES
('Google Ads', 28.00, 'Digital Performance', 'Search', 'High-intent search traffic and Google Shopping queries'),
('Instagram', 14.00, 'Social & Visual Discovery', 'Instagram', 'Reels, visual carousels, and aesthetic lifestyle stories'),
('YouTube', 12.00, 'Video Content', 'Youtube', 'In-stream video, unboxing demonstrations, and bumper ads'),
('Facebook', 11.00, 'Social Feeds', 'Facebook', 'Feed link placements, retargeting, and demographic custom audiences'),
('Influencer', 22.00, 'Creator Partnerships', 'Sparkles', 'Sponsored creator referrals and trust endorsements'),
('Newspaper', NULL, 'Traditional Print', 'Newspaper', 'High-trust offline regional print circulation and inserts')
ON CONFLICT (platform) DO UPDATE SET avg_cpc = EXCLUDED.avg_cpc;

-- 5. Optimization History Table
CREATE TABLE IF NOT EXISTS public.optimization_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_email TEXT NOT NULL,
    category TEXT NOT NULL,
    budget NUMERIC(14,2) NOT NULL,
    tier TEXT NOT NULL CHECK (tier IN ('Budget', 'Mid', 'Premium')),
    style TEXT NOT NULL CHECK (style IN ('Digital-First', 'Traditional-Mixed')),
    top_channel TEXT NOT NULL,
    expected_customers NUMERIC(10,1),
    roas NUMERIC(6,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on optimization_history
ALTER TABLE public.optimization_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own optimization records"
ON public.optimization_history FOR SELECT
USING (auth.jwt() ->> 'email' = user_email);

CREATE POLICY "Users can insert their own optimization records"
ON public.optimization_history FOR INSERT
WITH CHECK (auth.jwt() ->> 'email' = user_email);

-- Insert initial admin user reference for owner
-- Note: Replace with actual Auth UID upon first Supabase Auth sign in
INSERT INTO public.user_roles (email, full_name, role, plan)
VALUES ('owner@marketopt.internal', 'Lithish Balaji', 'admin', 'Enterprise')
ON CONFLICT (email) DO NOTHING;
