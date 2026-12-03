"""
MarketOpt - Supabase Integration and Local Fallback Store
Handles Supabase Auth & PostgreSQL interactions with an in-memory/JSON local store
for development and offline resilience.
"""

import os
import json
import uuid
import datetime
from typing import Dict, Any, List, Optional

try:
    from supabase import create_client, Client
except ImportError:
    create_client = None
    Client = Any

SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "")

class SupabaseService:
    _instance: Optional["SupabaseService"] = None

    def __init__(self):
        self.client: Optional[Client] = None
        if SUPABASE_URL and SUPABASE_KEY and create_client:
            try:
                self.client = create_client(SUPABASE_URL, SUPABASE_KEY)
            except Exception as e:
                print(f"[SupabaseService] Warning: Failed to initialize Supabase client: {e}")
                self.client = None

        # Local persistence store for accounts, optimization history, and platform metrics
        self.local_users: Dict[str, Dict[str, Any]] = {
            "owner@marketopt.internal": {
                "id": "owner-master-001",
                "email": "owner@marketopt.internal",
                "full_name": "Lithish Balaji (Founder)",
                "role": "admin",
                "created_at": datetime.datetime.now().isoformat(),
                "plan": "Enterprise",
                "status": "Active"
            },
            "demo@marketopt.com": {
                "id": "demo-user-002",
                "email": "demo@marketopt.com",
                "full_name": "Sarah Connor",
                "role": "customer",
                "created_at": (datetime.datetime.now() - datetime.timedelta(days=12)).isoformat(),
                "plan": "Growth Pro",
                "status": "Active"
            },
            "growth@retailbrand.in": {
                "id": "demo-user-003",
                "email": "growth@retailbrand.in",
                "full_name": "Arjun Verma",
                "role": "customer",
                "created_at": (datetime.datetime.now() - datetime.timedelta(days=5)).isoformat(),
                "plan": "Starter",
                "status": "Active"
            }
        }

        self.history: List[Dict[str, Any]] = [
            {
                "id": str(uuid.uuid4()),
                "user_email": "demo@marketopt.com",
                "category": "Clothing & Fashion",
                "budget": 500000,
                "tier": "Mid",
                "style": "Digital-First",
                "top_channel": "Instagram",
                "expected_customers": 1142,
                "roas": 2.5,
                "created_at": (datetime.datetime.now() - datetime.timedelta(hours=2)).isoformat()
            },
            {
                "id": str(uuid.uuid4()),
                "user_email": "growth@retailbrand.in",
                "category": "Hotels & Hospitality",
                "budget": 1200000,
                "tier": "Premium",
                "style": "Digital-First",
                "top_channel": "Instagram",
                "expected_customers": 1820,
                "roas": 3.1,
                "created_at": (datetime.datetime.now() - datetime.timedelta(hours=14)).isoformat()
            }
        ]

    @classmethod
    def get_instance(cls) -> "SupabaseService":
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance

    def sign_in(self, email: str, password: str) -> Dict[str, Any]:
        """
        Authenticate user. Supports Master Owner bypass and Supabase Auth.
        """
        email_clean = email.strip().lower()

        # Master Owner Bypass (Lithish Balaji)
        if email_clean in ["owner", "owner@marketopt.internal"] and password == "Owner@123":
            return {
                "user": self.local_users["owner@marketopt.internal"],
                "token": "token_admin_owner_session_9921",
                "is_admin": True,
            }

        # Demo user credentials for testing
        if email_clean == "demo@marketopt.com" and password == "Demo@123":
            return {
                "user": self.local_users["demo@marketopt.com"],
                "token": "token_demo_user_session_4412",
                "is_admin": False,
            }

        if self.client:
            try:
                res = self.client.auth.sign_in_with_password({"email": email_clean, "password": password})
                if res.user:
                    user_data = {
                        "id": res.user.id,
                        "email": res.user.email,
                        "full_name": res.user.user_metadata.get("full_name") or res.user.email.split("@")[0],
                        "role": "admin" if res.user.email == "owner@marketopt.internal" else "customer",
                        "created_at": res.user.created_at,
                        "plan": "Growth Pro",
                        "status": "Active"
                    }
                    self.local_users[email_clean] = user_data
                    return {
                        "user": user_data,
                        "token": res.session.access_token if res.session else "session_token",
                        "is_admin": user_data["role"] == "admin"
                    }
            except Exception as e:
                raise ValueError(f"Supabase login failed: {str(e)}")

        # Check local store if user registered locally
        if email_clean in self.local_users:
            stored_pwd = self.local_users[email_clean].get("password")
            if stored_pwd and stored_pwd == password:
                u = self.local_users[email_clean]
                return {
                    "user": u,
                    "token": f"token_{u['id']}",
                    "is_admin": u.get("role") == "admin"
                }

        raise ValueError("Invalid email or password. Please verify your credentials.")

    def sign_up(self, full_name: str, email: str, password: str) -> Dict[str, Any]:
        """
        Register a new SaaS user.
        """
        email_clean = email.strip().lower()

        if self.client:
            try:
                res = self.client.auth.sign_up({
                    "email": email_clean,
                    "password": password,
                    "options": {"data": {"full_name": full_name.strip()}}
                })
                user_id = res.user.id if res.user else str(uuid.uuid4())
                user_data = {
                    "id": user_id,
                    "email": email_clean,
                    "full_name": full_name.strip(),
                    "role": "customer",
                    "created_at": datetime.datetime.now().isoformat(),
                    "plan": "Starter Free",
                    "status": "Active"
                }
                self.local_users[email_clean] = user_data
                return {
                    "user": user_data,
                    "token": res.session.access_token if (res.session) else f"token_{user_id}",
                    "message": "Account created successfully."
                }
            except Exception as e:
                raise ValueError(f"Supabase registration error: {str(e)}")

        # Fallback local store registration
        user_id = str(uuid.uuid4())
        user_data = {
            "id": user_id,
            "email": email_clean,
            "full_name": full_name.strip(),
            "password": password,
            "role": "customer",
            "created_at": datetime.datetime.now().isoformat(),
            "plan": "Starter Free",
            "status": "Active"
        }
        self.local_users[email_clean] = user_data
        return {
            "user": {k: v for k, v in user_data.items() if k != "password"},
            "token": f"token_{user_id}",
            "message": "Account created successfully."
        }

    def record_optimization(self, record: Dict[str, Any]):
        record["id"] = str(uuid.uuid4())
        record["created_at"] = datetime.datetime.now().isoformat()
        self.history.insert(0, record)

        if self.client:
            try:
                self.client.table("optimization_history").insert(record).execute()
            except Exception:
                pass

    def get_all_users(self) -> List[Dict[str, Any]]:
        # Strip sensitive data
        return [
            {k: v for k, v in u.items() if k != "password"}
            for u in self.local_users.values()
        ]

    def get_history(self, limit: int = 50) -> List[Dict[str, Any]]:
        return self.history[:limit]

    def get_platform_analytics(self) -> Dict[str, Any]:
        total_optimizations = len(self.history)
        total_budget_modeled = sum(h.get("budget", 0) for h in self.history)
        total_predicted_customers = sum(h.get("expected_customers", 0) for h in self.history)
        return {
            "total_users": len(self.local_users),
            "total_optimizations": total_optimizations,
            "total_budget_modeled": total_budget_modeled,
            "total_predicted_customers": round(total_predicted_customers, 0),
            "top_categories": [
                {"name": "Clothing & Fashion", "count": 14},
                {"name": "Hotels & Hospitality", "count": 9},
                {"name": "Software / SaaS", "count": 7},
                {"name": "Real Estate", "count": 5},
            ]
        }
