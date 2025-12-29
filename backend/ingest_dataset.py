import json
import sqlite3
import pandas as pd
from database import init_db, insert_recipe

def ingest_json(filepath):
    print(f"Ingesting JSON from {filepath}...")
    try:
        with open(filepath, 'r') as f:
            recipes = json.load(f)
            for r in recipes:
                insert_recipe(r)
        print(f"Successfully ingested {len(recipes)} recipes from JSON.")
    except Exception as e:
        print(f"Error ingesting JSON: {e}")

def ingest_csv(filepath):
    print(f"Ingesting CSV from {filepath}...")
    try:
        df = pd.read_csv(filepath)
        # Normalize columns here if needed
        # Assuming CSV has columns: name, ingredients, steps, etc.
        # We need to parse stringified lists if they exist
        
        count = 0
        for _, row in df.iterrows():
            # Basic parsing logic - customize based on dataset format
            try:
                ing_str = row.get('ingredients', '[]')
                ingredients = eval(ing_str) if isinstance(ing_str, str) else []
                
                steps_str = row.get('steps', '[]')
                steps = eval(steps_str) if isinstance(steps_str, str) else []
                
                recipe_data = {
                    "name": row.get('name', 'Unknown Recipe'),
                    "ingredients": ingredients,
                    "instructions": "",
                    "steps": steps,
                    "prep_time": str(row.get('minutes', 0)) + " mins",
                    "difficulty": "Medium",
                    "calories": int(row.get('calories', 0)),
                    "image": row.get('image_url', '')
                }
                insert_recipe(recipe_data)
                count += 1
            except Exception as inner_e:
                print(f"Skipping row due to error: {inner_e}")
                continue
                
        print(f"Successfully ingested {count} recipes from CSV.")
    except Exception as e:
        print(f"Error ingesting CSV: {e}")

if __name__ == "__main__":
    init_db()
    
    import sys
    if len(sys.argv) > 1:
        filename = sys.argv[1]
        if filename.endswith('.json'):
            ingest_json(filename)
        elif filename.endswith('.csv'):
            ingest_csv(filename)
        else:
            print("Unsupported file format.")
    else:
        # Default behavior
        ingest_json('recipes.json')
