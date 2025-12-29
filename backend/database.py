import sqlite3
import os
import json
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

# Initialize Client
url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY")
supabase: Client = None

def init_db():
    global supabase
    if not url or not key:
        print("CRITICAL: SUPABASE_URL or SUPABASE_KEY missing!")
        return
    try:
        supabase = create_client(url, key)
        print("Connected to Supabase successfully.")
    except Exception as e:
        print(f"Supabase Connection Error: {e}")

def search_recipes_by_ingredients(available_ingredients):
    """
    Fetch all recipes from Supabase and filter/rank them locally.
    (Optimized approach for small datasets < 1000 items)
    """
    if not supabase:
        print("Supabase client not initialized.")
        return []
    
    try:
        # Fetch all recipes (Supabase defaults to 1000 limit which is fine for now)
        response = supabase.table('recipes').select("*").execute()
        return response.data
    except Exception as e:
        print(f"Error fetching recipes from Supabase: {e}")
        return []

# Legacy wrapper for compatibility if needed, but we essentially just return raw rows
# and let main.py handle the JSON parsing and strict matching logic.
