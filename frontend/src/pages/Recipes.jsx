import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { recommendRecipes } from '../api';
import Button from '../components/Button';
import { Clock, Flame, ChefHat, ToggleLeft, ToggleRight } from 'lucide-react';
import { getRecipeEmoji, getRecipeCategory, getRecipeStatus } from '../utils/recipeUtils';

const RecipeCard = ({ recipe, onClick }) => {
    const status = getRecipeStatus(recipe.missing_ingredients.length);
    const emoji = getRecipeEmoji(recipe);
    const category = getRecipeCategory(recipe);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={onClick}
            className="group bg-white rounded-3xl overflow-hidden border-2 border-cafe-bg shadow-sm hover:shadow-xl hover:border-cafe-primary/50 cursor-pointer flex flex-col h-full p-6 relative"
        >
            {/* Header: Emoji & Category */}
            <div className="flex justify-between items-start mb-4">
                <div className="text-5xl filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {emoji}
                </div>
                <span className="text-xs font-black tracking-wider text-cafe-muted bg-cafe-light px-3 py-1 rounded-full uppercase border border-cafe-bg/50">
                    {category}
                </span>
            </div>

            {/* AI Badge if applicable */}
            {recipe.id < 0 && (
                <div className="absolute top-6 right-16">
                    <span className="bg-gradient-to-r from-violet-100 to-fuchsia-100 text-violet-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-violet-200 flex items-center gap-1">
                        <ChefHat size={10} /> AI
                    </span>
                </div>
            )}

            {/* Content Body */}
            <div className="flex-1 flex flex-col">
                <h3 className="text-2xl font-black text-cafe-dark mb-3 leading-tight group-hover:text-cafe-primary transition-colors font-sans w-full">
                    {recipe.name}
                </h3>

                <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm font-bold text-cafe-muted/80 mb-6">
                    <span className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-lg">
                        <Clock size={14} className="text-cafe-primary" /> {recipe.prep_time}
                    </span>
                    <span className="flex items-center gap-1.5 bg-orange-50 px-2 py-1 rounded-lg text-orange-700">
                        <Flame size={14} /> {recipe.calories}
                    </span>
                </div>

                {/* Status Badge (Large Footer) */}
                <div className={`mt-auto rounded-xl p-3 text-center border-2 transition-colors duration-300 ${status.color.replace('text-', 'text-').replace('border-', 'border-').replace('bg-', 'bg-') // Ensure classes pass through
                    } ${status.color}`}>
                    <span className="font-black text-sm block">
                        {status.label}
                    </span>
                    {recipe.missing_ingredients.length > 0 && (
                        <span className="text-xs font-medium opacity-80 block mt-0.5">
                            {recipe.missing_ingredients.length === 1
                                ? `Missing: ${recipe.missing_ingredients[0]}`
                                : `${recipe.missing_ingredients.length} ingredients missing`}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const Recipes = ({ ingredients, onSelectRecipe, onBack }) => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCookableOnly, setShowCookableOnly] = useState(false);

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const data = await recommendRecipes(ingredients);
                setRecipes(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchRecipes();
    }, [ingredients]);

    const filteredRecipes = showCookableOnly
        ? recipes.filter(r => r.missing_ingredients.length === 0)
        : recipes;

    return (
        <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-4xl font-black text-cafe-dark mb-1">Menu of the Day 🥘</h2>
                    <p className="text-cafe-muted font-medium">Curated just for you</p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setShowCookableOnly(!showCookableOnly)}
                        className="flex items-center gap-2 text-cafe-dark font-bold hover:text-cafe-primary transition-colors"
                    >
                        <span className="text-sm">Ready to Cook Only</span>
                        {showCookableOnly ? <ToggleRight size={32} className="text-cafe-primary" /> : <ToggleLeft size={32} className="text-gray-300" />}
                    </button>
                    <Button variant="secondary" onClick={onBack}>Modify Ingredients</Button>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-96 bg-white/50 animate-pulse rounded-3xl" />
                    ))}
                </div>
            ) : (
                <div className="min-h-[50vh]">
                    {filteredRecipes.length === 0 && showCookableOnly ? (
                        <div className="text-center py-20 bg-white/50 rounded-3xl border-2 border-dashed border-cafe-bg">
                            <p className="text-xl text-cafe-muted font-bold">No 100% matched recipes yet! 🥣</p>
                            <p className="mt-2 text-sm text-cafe-muted/80">Try untoggling the filter to see partially matched ones.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-12">
                            <AnimatePresence>
                                {filteredRecipes.map(recipe => (
                                    <RecipeCard key={recipe.id} recipe={recipe} onClick={() => onSelectRecipe(recipe)} />
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Recipes;
