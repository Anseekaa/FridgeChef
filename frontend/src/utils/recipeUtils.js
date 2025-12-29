export const getRecipeImage = (recipe) => {
    // 1. Use existing image if valid
    if (recipe.image && recipe.image.startsWith('http')) return recipe.image;

    const lowerName = recipe.name.toLowerCase();

    // 2. Keyword/Category Matching (Robust & High Quality)
    // We map specifics to known high-quality Unsplash IDs to avoid "random" bad images
    if (lowerName.includes('avocado') || lowerName.includes('toast')) return "https://images.unsplash.com/photo-1588137372308-15f75323ca8d?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('pancake') || lowerName.includes('crepe')) return "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('egg') || lowerName.includes('omelet')) return "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('salad') || lowerName.includes('bowl')) return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('pasta') || lowerName.includes('spaghetti')) return "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('curry') || lowerName.includes('masala')) return "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('burger') || lowerName.includes('sandwich')) return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('smoothie') || lowerName.includes('drink')) return "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('steak') || lowerName.includes('beef')) return "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('chicken')) return "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('sushi') || lowerName.includes('fish')) return "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80";
    if (lowerName.includes('cake') || lowerName.includes('dessert')) return "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80";

    // 3. Fallback to broad categories if specific name fails
    // (Using specific Unsplash IDs for reliability instead of random source)
    // Breakfast
    if (lowerName.includes('morning') || lowerName.includes('breakfast'))
        return "https://images.unsplash.com/photo-1533089862017-ec13f8902579?auto=format&fit=crop&w=800&q=80";

    // Fruit
    if (lowerName.includes('fruit') || lowerName.includes('berry'))
        return "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80";

    // 4. Ultimate Fallback (Method from prompt)
    // Construct a search URL as requested, but knowing source.unsplash is flaky, we default to a safe 'food' image if all else fails
    // But let's try to honor the request for a dynamic URL if we really don't know:
    // return `https://source.unsplash.com/600x400/?${recipe.name.replace(/\s+/g, '-')}`; 
    // ^ Commented out because source.unsplash is deprecated. Returning a safe generic instead.

    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";
};

export const getRecipeStatus = (missingCount) => {
    if (missingCount === 0) return { label: "Ready to Cook! 🍳", color: "bg-green-100 text-green-700 border-green-200" };
    if (missingCount <= 2) return { label: "Almost there ✨", color: "bg-yellow-100 text-yellow-700 border-yellow-200" };
    return { label: `Missing ${missingCount} items ❗`, color: "bg-red-50 text-red-600 border-red-100" };
};



export const getFallbackImage = () => "https://images.unsplash.com/photo-1504674900247-0877df9cc836";

export const getRecipeEmoji = (recipe) => {
    const lowerName = recipe.name.toLowerCase();
    const ings = recipe.ingredients ? recipe.ingredients.join(' ').toLowerCase() : '';

    if (lowerName.includes('avocado') || lowerName.includes('guacamole')) return '🥑';
    if (lowerName.includes('pancake') || lowerName.includes('waffle')) return '🥞';
    if (lowerName.includes('burger')) return '🍔';
    if (lowerName.includes('sandwich') || lowerName.includes('toast')) return '🥪';
    if (lowerName.includes('salad') || lowerName.includes('bowl')) return '🥗';
    if (lowerName.includes('spaghetti') || lowerName.includes('pasta') || lowerName.includes('noodle')) return '🍝';
    if (lowerName.includes('rice') || lowerName.includes('curry')) return '🍛';
    if (lowerName.includes('soup') || lowerName.includes('stew')) return '🍲';
    if (lowerName.includes('pizza')) return '🍕';
    if (lowerName.includes('egg') || lowerName.includes('omelet') || lowerName.includes('scramble')) return '🍳';
    if (lowerName.includes('cake') || lowerName.includes('cookie') || lowerName.includes('dessert') || lowerName.includes('muffin')) return '🧁';
    if (lowerName.includes('smoothie') || lowerName.includes('juice') || lowerName.includes('drink')) return '🥤';
    if (lowerName.includes('steak') || lowerName.includes('beef') || lowerName.includes('meat')) return '🥩';
    if (lowerName.includes('chicken') || lowerName.includes('wing')) return '🍗';
    if (lowerName.includes('fish') || lowerName.includes('sushi') || lowerName.includes('salmon')) return '🍣';
    if (lowerName.includes('taco') || lowerName.includes('burrito')) return '🌮';
    if (lowerName.includes('coffee') || lowerName.includes('latte')) return '☕';
    if (lowerName.includes('tea')) return '🍵';

    // Ingredient based fallbacks
    if (ings.includes('bread') || ings.includes('flour')) return '🥖';
    if (ings.includes('cheese')) return '🧀';
    if (ings.includes('fruit') || ings.includes('apple') || ings.includes('berry')) return '🍎';
    if (ings.includes('vegetable') || ings.includes('carrot') || ings.includes('green')) return '🥦';

    return '🍽️';
};

export const getRecipeCategory = (recipe) => {
    const lowerName = recipe.name.toLowerCase();
    if (lowerName.includes('breakfast') || lowerName.includes('pancake') || lowerName.includes('egg') || lowerName.includes('toast') || lowerName.includes('oat')) return 'BREAKFAST';
    if (lowerName.includes('salad') || lowerName.includes('soup') || lowerName.includes('bowl')) return 'LUNCH';
    if (lowerName.includes('steak') || lowerName.includes('curry') || lowerName.includes('pasta') || lowerName.includes('burger')) return 'DINNER';
    if (lowerName.includes('cookie') || lowerName.includes('cake') || lowerName.includes('dessert')) return 'SWEET';
    if (lowerName.includes('smoothie') || lowerName.includes('drink')) return 'DRINK';
    return 'MAIN COURSE';
};
