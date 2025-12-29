import React, { useEffect, useState } from 'react';
import { recommendRecipes } from '../api';
import { GLOBAL_SUBSTITUTIONS } from '../data/substitutions';

const RecipeList = ({ ingredients, onBack, onAddToShoppingList }) => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [speakingStep, setSpeakingStep] = useState(null);
    const [acceptedSubstitutions, setAcceptedSubstitutions] = useState(new Set());

    // Fallback Image Logic
    const getRecipeImage = (recipe) => {
        if (recipe.image && recipe.image.startsWith('http')) return recipe.image;

        // Return thematic placeholders based on name text
        const lowerName = recipe.name.toLowerCase();
        if (lowerName.includes('curry') || lowerName.includes('masala') || lowerName.includes('chicken'))
            return "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"; // Curry
        if (lowerName.includes('sweet') || lowerName.includes('cake') || lowerName.includes('dessert') || lowerName.includes('chocolate'))
            return "https://images.unsplash.com/photo-1563729768-6af7c46685a9?auto=format&fit=crop&w=800&q=80"; // Dessert
        if (lowerName.includes('smoothie') || lowerName.includes('drink') || lowerName.includes('tea') || lowerName.includes('chai'))
            return "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80"; // Drink
        if (lowerName.includes('salad') || lowerName.includes('bowl'))
            return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"; // Salad
        if (lowerName.includes('bread') || lowerName.includes('toast') || lowerName.includes('sandwich'))
            return "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80"; // Toast/Sandwich

        // Generic Fallback
        return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";
    };

    // Reset substitutions when changing recipes
    useEffect(() => {
        if (selectedRecipe) {
            setAcceptedSubstitutions(new Set());
        }
    }, [selectedRecipe]);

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

    const handleAcceptSubstitution = (ingredient) => {
        const newSet = new Set(acceptedSubstitutions);
        newSet.add(ingredient);
        setAcceptedSubstitutions(newSet);
    };

    const handleAddMissingToShoppingList = () => {
        if (!selectedRecipe) return;

        // Filter out ingredients that have accepted substitutions
        const itemsToAdd = selectedRecipe.missing_ingredients.filter(
            item => !acceptedSubstitutions.has(item)
        );

        if (itemsToAdd.length > 0) {
            onAddToShoppingList(itemsToAdd);
        } else {
            alert("All missing items are substituted! Nothing to add.");
        }
    };

    const handleSpeakStep = (text, index) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // Stop any previous speech
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onend = () => setSpeakingStep(null);
            setSpeakingStep(index);
            window.speechSynthesis.speak(utterance);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <div className="loading">Finding recipes...</div>;

    // Detailed View Mode
    if (selectedRecipe) {
        // Calculate remaining missing items count
        const remainingMissingCount = selectedRecipe.missing_ingredients.filter(
            item => !acceptedSubstitutions.has(item)
        ).length;

        return (
            <div className="recipe-detail-container">
                <div className="detail-header">
                    <button onClick={() => setSelectedRecipe(null)} className="secondary-btn">← Back</button>
                    <h1>
                        {selectedRecipe.name}
                        {selectedRecipe.id < 0 ? (
                            <span className="recipe-badge ai-badge">✨ Chef AI Special</span>
                        ) : (
                            <span className="recipe-badge verified-badge">✅ Verified</span>
                        )}
                    </h1>
                    <div className="detail-actions">
                        {remainingMissingCount > 0 ? (
                            <button
                                onClick={handleAddMissingToShoppingList}
                                className="action-btn"
                                style={{ background: '#ff9800', color: 'white' }}
                            >
                                🛒 Add Missing ({remainingMissingCount})
                            </button>
                        ) : (
                            <button className="action-btn" style={{ background: '#4CAF50', color: 'white', cursor: 'default' }}>
                                ✅ Ready to Cook
                            </button>
                        )}
                        <button onClick={handlePrint} className="action-btn" title="Print Recipe">🖨️ Print</button>
                    </div>
                </div>

                <div className="recipe-meta-banner">
                    <img src={getRecipeImage(selectedRecipe)} alt={selectedRecipe.name} className="detail-image" onError={(e) => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"} />
                    <div className="meta-stats">
                        <div className="stat">⏱️ {selectedRecipe.prep_time}</div>
                        <div className="stat">📊 {selectedRecipe.difficulty}</div>
                        <div className="stat">🔥 {selectedRecipe.calories} kcal</div>
                        <div className="stat">🎯 {Math.round(selectedRecipe.match_percentage * 100)}% Match</div>
                    </div>
                </div>

                <div className="detail-content">
                    <div className="ingredients-section">
                        <h3>Ingredients</h3>
                        <ul>
                            {selectedRecipe.ingredients.map((ing, i) => {
                                const isMissing = selectedRecipe.missing_ingredients.includes(ing);
                                const isSubstituted = acceptedSubstitutions.has(ing);

                                // Check local recipe substitutes first, then global
                                let substitute = (selectedRecipe.substitutes && selectedRecipe.substitutes[ing]) || GLOBAL_SUBSTITUTIONS[ing.toLowerCase()];

                                return (
                                    <li key={i} className={isMissing ? (isSubstituted ? 'substituted-item' : 'missing-item') : 'have-item'}>
                                        <div className="ingredient-row-content">
                                            <span>
                                                {ing}
                                                {isMissing && !isSubstituted && <span className="missing-tag">Missing</span>}
                                                {isSubstituted && <span className="sub-tag">Using Substitute</span>}
                                            </span>

                                            {isMissing && !isSubstituted && substitute && (
                                                <div className="sub-tip-container">
                                                    <span className="sub-tip">💡 Try: {substitute}</span>
                                                    <button
                                                        className="use-sub-btn"
                                                        onClick={() => handleAcceptSubstitution(ing)}
                                                    >
                                                        Use This
                                                    </button>
                                                </div>
                                            )}
                                            {isMissing && isSubstituted && (
                                                <div className="sub-active-tip">
                                                    🔄 Using {substitute} instead
                                                </div>
                                            )}
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="steps-section">
                        <h3>Instructions</h3>
                        <div className="steps-list">
                            {selectedRecipe.steps && selectedRecipe.steps.map((step, i) => (
                                <div key={i} className={`step-item ${speakingStep === i ? 'speaking' : ''}`} onClick={() => handleSpeakStep(step, i)}>
                                    <span className="step-num">{i + 1}</span>
                                    <p>{step}</p>
                                    <button className="speak-btn" onClick={(e) => { e.stopPropagation(); handleSpeakStep(step, i); }}>
                                        {speakingStep === i ? '🔊 Playing...' : '🔈 Listen'}
                                    </button>
                                </div>
                            ))}
                            {(!selectedRecipe.steps || selectedRecipe.steps.length === 0) && <p>{selectedRecipe.instructions}</p>}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="recipe-container">
            <h2>Suggested Recipes</h2>
            {recipes.length === 0 ? (
                <p>No matching recipes found.</p>
            ) : (
                <div className="recipe-grid">
                    {recipes.map(recipe => (
                        <div key={recipe.id} className="recipe-card" onClick={() => setSelectedRecipe(recipe)}>
                            <img
                                src={getRecipeImage(recipe)}
                                alt={recipe.name}
                                className="card-image"
                                onError={(e) => {
                                    e.target.onerror = null; // Prevent infinite loop
                                    e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";
                                }}
                            />
                            <div className="card-content">
                                <h3>
                                    {recipe.name}
                                    {recipe.id < 0 && <span className="recipe-badge ai-badge card-badge">✨ AI</span>}
                                </h3>
                                <div className="card-meta">
                                    <span>⏱️ {recipe.prep_time}</span>
                                    <span>🔥 {recipe.calories} kcal</span>
                                </div>
                                <div className="card-missing-summary">
                                    {recipe.missing_ingredients.length > 0 ? (
                                        <span className="missing-alert">Missing {recipe.missing_ingredients.length} items</span>
                                    ) : (
                                        <span className="perfect-match">Perfect Match!</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <button onClick={onBack} className="secondary-btn">Back to Ingredients</button>
        </div>
    );
};

export default RecipeList;
