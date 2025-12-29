from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import uvicorn
import shutil
import os
import json
import random

# Database Imports
from database import init_db, search_recipes_by_ingredients

# YOLO & Vision Imports
from ultralytics import YOLO
from PIL import Image
from google.cloud import vision
import io

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load YOLO Model
model = YOLO('yolov8m-worldv2.pt') 

FRIDGE_VOCAB = [
    # Vegetables & Fruits (Expanded)
    "apple", "banana", "orange", "broccoli", "carrot", "cucumber", "tomato", "potato", 
    "onion", "garlic", "spinach", "lettuce", "pepper", "lemon", "lime", "avocado", 
    "corn", "eggplant", "mushroom", "zucchini", "ginger", "cabbage", "cauliflower",
    "grape", "strawberry", "blueberry", "raspberry", "melon", "watermelon", "pear",
    "peach", "pineapple", "mango", "kiwi", "papaya", "celery", "asparagus", "green_bean",
    "pea", "sweet_potato", "squash", "pumpkin", "radish", "beet", "turnip", "kale",
    "vegetable", "fruit", "root_vegetable", "fresh_produce", # Catch-Alls

    # Proteins (Expanded)
    "egg", "chicken_breast", "ground_beef", "steak", "pork_chop", "salmon", "shrimp", 
    "bacon", "sausage", "tofu", "cheese", "milk", "yogurt", "butter", "fish",
    "ham", "turkey", "salami", "pepperoni", "hot_dog", "tuna", "crab", "lobster",
    "clam", "mussel", "beef", "pork", "lamb", "duck", "meatball", "burger",
    "meat", "seafood", "poultry", # Catch-Alls

    # Cans, Jars & Condiments
    "can", "bottle", "jar", "bag", "box", "carton", "packet", "tube",
    "ketchup", "mustard", "mayonnaise", "hot_sauce", "soy_sauce", "bbq_sauce",
    "salsa", "hummus", "jam", "jelly", "honey", "syrup", "peanut_butter",
    "pickle", "olive", "oil", "vinegar", "dressing", "marinade", "soup",
    "condiment", "sauce", "food_container", # Catch-Alls
    
    # Pantry/Grains & Others
    "rice", "pasta", "bread", "beans", "lentils", "oats", "flour", "sugar", "salt", 
    "pepper", "cereal", "cracker", "cookie", "chip", "nut", "seed", "chocolate",
    "coffee", "tea", "juice", "soda", "water", "wine", "beer",
    "snack", "drink", "beverage", "grain" # Catch-Alls
]
model.set_classes(FRIDGE_VOCAB)

# -----------------
# DATA MODELS
# -----------------
class Recipe(BaseModel):
    id: int
    name: str
    ingredients: List[str]
    instructions: str
    steps: List[str]
    prep_time: str
    difficulty: str
    calories: int
    image: str
    substitutes: Dict[str, str] = {}
    missing_ingredients: List[str] = []
    match_percentage: float = 0.0

# -----------------
# STARTUP
# -----------------
@app.on_event("startup")
def on_startup():
    init_db()

# -----------------
# HYBRID RECIPE GENERATOR
# -----------------
class RecipeGenerator:
    def __init__(self):
        self.templates = {
            "stir_fry": {
                "name": "Custom {protein} & {veg} Stir-Fry",
                "base_ings": ["soy sauce", "oil", "garlic", "ginger"],
                "steps": [
                    "Heat oil in a wok or large pan.",
                    "Stir fry {protein} until cooked through.",
                    "Add {veg} and cook until tender-crisp.",
                    "Mix in soy sauce, garlic, and ginger.",
                    "Serve hot over rice or noodles."
                ]
            },
            "pasta": {
                "name": "Creamy {protein} Pasta with {veg}",
                "base_ings": ["pasta", "cream", "butter", "cheese"],
                "steps": [
                    "Boil pasta until al dente.",
                    "In a separate pan, cook {protein}.",
                    "Add {veg} and sauté.",
                    "Stir in cream, butter, and cheese to make a sauce.",
                    "Toss pasta and sauce together."
                ]
            },
            "salad": {
                "name": "Fresh {protein} & {veg} Salad",
                "base_ings": ["olive oil", "vinegar", "salt", "pepper"],
                "steps": [
                    "Chop {veg} into bite-sized pieces.",
                    "Cook or prepare {protein}.",
                    "Toss everything in a large bowl.",
                    "Drizzle with olive oil and vinegar.",
                    "Season with salt and pepper."
                ]
            }
        }
    
    def classify_ingredient(self, ing):
        ing = ing.lower()
        if ing in ["chicken", "beef", "pork", "tofu", "egg", "shrimp", "salmon", "cheese"]:
            return "protein"
        if ing in ["rice", "pasta", "bread", "noodles", "potato"]:
            return "carb"
        if ing in ["broccoli", "carrot", "onion", "pepper", "spinach", "tomato", "mushroom"]:
            return "veg"
        return "other"

    def generate(self, available_ingredients):
        # Classify available ingredients
        classified = {"protein": [], "carb": [], "veg": [], "other": []}
        for ing in available_ingredients:
            cat = self.classify_ingredient(ing)
            classified[cat].append(ing)
            
        generated_recipes = []
        
        # Try to make a Stir Fry
        if classified["protein"] and classified["veg"]:
            p = classified["protein"][0]
            v = classified["veg"][0]
            t = self.templates["stir_fry"]
            
            r = Recipe(
                id=-random.randint(1000, 9999), # Negative ID for AI recipes
                name=t["name"].format(protein=p.title(), veg=v.title()),
                ingredients=[p, v] + t["base_ings"],
                instructions="See steps.",
                steps=[s.format(protein=p, veg=v) for s in t["steps"]],
                prep_time="20 mins",
                difficulty="Easy",
                calories=500,
                image="https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
                substitutes={},
                missing_ingredients=[],
                match_percentage=1.0 
            )
            generated_recipes.append(r)

        # Try to make Pasta
        if "pasta" in classified["carb"] and classified["protein"]:
             p = classified["protein"][0]
             v = classified["veg"][0] if classified["veg"] else "herbs"
             t = self.templates["pasta"]
             
             r = Recipe(
                 id=-random.randint(1000, 9999),
                 name=t["name"].format(protein=p.title(), veg=v.title()),
                 ingredients=["pasta", p, v] + t["base_ings"],
                 instructions="See steps.",
                 steps=[s.format(protein=p, veg=v) for s in t["steps"]],
                 prep_time="25 mins",
                 difficulty="Medium",
                 calories=600,
                 image="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
                 substitutes={},
                 missing_ingredients=[],
                 match_percentage=1.0
             )
             generated_recipes.append(r)

        return generated_recipes

chef_ai = RecipeGenerator()

# -----------------
# ENDPOINTS
# -----------------
@app.post("/detect")
async def detect_ingredients(file: UploadFile = File(...)):
    filename = f"temp_{file.filename}"
    with open(filename, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    detected_items = set()
    
    # Run YOLO with Test Time Augmentation (TTA) and lowered confidence
    results = model(filename, augment=True, conf=0.03, iou=0.3)
    for r in results:
        for box in r.boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            if conf > 0.05:  # Lowered confidence for hybrid approach
                detected_items.add(model.names[cls_id])
    
    # Run Google Cloud Vision (as backup/enhancement)
    try:
        client = vision.ImageAnnotatorClient()
        with io.open(filename, 'rb') as image_file:
            content = image_file.read()
        image = vision.Image(content=content)
        
        # 1. Label Detection
        response_labels = client.label_detection(image=image)
        for label in response_labels.label_annotations:
             # Basic filtering: Check if label (or similar) is in our vocab
             desc = label.description.lower()
             if desc in FRIDGE_VOCAB:
                 detected_items.add(desc)
             # Also allow high confidence general food items
             elif label.score > 0.8:
                 detected_items.add(desc)

        # 2. Object Localization (Optional, similar to YOLO but from Google)
        response_objects = client.object_localization(image=image)
        for obj in response_objects.localized_object_annotations:
            name = obj.name.lower()
            if obj.score > 0.6:
                detected_items.add(name)
                
    except Exception as e:
        print(f"GCV Error: {e}")
        # Continue with just YOLO results if GCV fails

    os.remove(filename)
    return {"ingredients": list(detected_items)}

@app.post("/recommend", response_model=List[Recipe])
async def recommend_recipes(available_ingredients: List[str]):
    available_set = set(item.lower() for item in available_ingredients)
    recommendations = []
    
    # 1. Search in SQLite Database
    db_matches = search_recipes_by_ingredients(available_ingredients)
    
    seen_ids = set()
    seen_names = set()
    for row in db_matches:
        if row['id'] in seen_ids:
            continue
            
        # Normalize name: lowercase and strip whitespace
        name_key = row['name'].strip().lower()
        if name_key in seen_names:
            continue
            
        seen_ids.add(row['id'])
        seen_names.add(name_key)
        
        # DB stores ingredients. 
        # SQLite: JSON String. Supabase: List.
        raw_ings = row['ingredients']
        if isinstance(raw_ings, str):
            try: recipe_ings = json.loads(raw_ings)
            except: recipe_ings = []
        else:
            recipe_ings = raw_ings if raw_ings else []
            
        recipe_ing_set = set(i.lower() for i in recipe_ings)
        total_count = len(recipe_ing_set)
        if total_count == 0: continue
        
        matched = recipe_ing_set.intersection(available_set)
        match_count = len(matched)
        match_ratio = match_count / total_count
        
        # Strict logic: At least 2 ingredients AND 40% match
        if match_count >= 1 and match_ratio >= 0.2: # Relaxed slightly for testing
            missing = [i for i in recipe_ings if i.lower() not in available_set]
            
            # Parse other fields
            raw_steps = row['steps']
            if isinstance(raw_steps, str):
                 try: step_list = json.loads(raw_steps)
                 except: step_list = []
            else:
                 step_list = raw_steps if raw_steps else []
            
            raw_subs = row['substitutes']
            if isinstance(raw_subs, str):
                try: subs = json.loads(raw_subs)
                except: subs = {}
            else:
                subs = raw_subs if raw_subs else {}
            
            r = Recipe(
                id=row['id'],
                name=row['name'],
                ingredients=recipe_ings,
                instructions=row['instructions'] or "",
                steps=step_list,
                prep_time=row['prep_time'],
                difficulty=row['difficulty'],
                calories=row['calories'],
                image=row['image'],
                substitutes=subs,
                missing_ingredients=missing,
                match_percentage=match_ratio
            )
            recommendations.append(r)
            
    # Sort by match percentage
    recommendations.sort(key=lambda x: x.match_percentage, reverse=True)
    
    # 2. Hybrid Fallback (if few results)
    if len(recommendations) < 3:
        generated = chef_ai.generate(available_ingredients)
        for gen_recipe in generated:
             gen_name_key = gen_recipe.name.strip().lower()
             if gen_name_key not in seen_names:
                 recommendations.append(gen_recipe)
                 seen_names.add(gen_name_key)
        
    return recommendations

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
