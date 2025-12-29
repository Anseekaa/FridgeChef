import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Clock, Flame, PieChart, ArrowLeft, Printer, CheckCircle, Volume2, VolumeX, Trophy } from 'lucide-react';
import Button from '../components/Button';
import { GLOBAL_SUBSTITUTIONS } from '../data/substitutions';
import { getFallbackImage } from '../utils/recipeUtils';
import { useUser } from '../context/UserContext';
import confetti from 'canvas-confetti';

const RecipeDetail = ({ onAddToShoppingList }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const recipe = location.state?.recipe;
    const [acceptedSubstitutions, setAcceptedSubstitutions] = useState(new Set());
    const [speakingStep, setSpeakingStep] = useState(null);
    const { addXp, incrementStat, addCoins } = useUser();

    if (!recipe) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-cafe-dark">Recipe not found! 😕</h2>
                <Button onClick={() => navigate('/recipes')} className="mt-4">Back to Menu</Button>
            </div>
        );
    }

    const handleAcceptSubstitution = (ingredient) => {
        const newSet = new Set(acceptedSubstitutions);
        newSet.add(ingredient);
        setAcceptedSubstitutions(newSet);
    };

    const handleSpeakStep = (text, index) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            if (speakingStep === index) {
                setSpeakingStep(null);
                return;
            }
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onend = () => setSpeakingStep(null);
            setSpeakingStep(index);
            window.speechSynthesis.speak(utterance);
        }
    };

    const handleCooked = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
        addXp(50);
        addCoins(20);
        incrementStat('recipesCooked');
        alert("Delicious! 😋 You earned 50 XP and 20 Coins!");
        navigate('/profile');
    };

    const remainingMissingCount = recipe.missing_ingredients.filter(
        item => !acceptedSubstitutions.has(item)
    ).length;

    const handleAddToShoppingList = () => {
        if (onAddToShoppingList) {
            const itemsToAdd = recipe.missing_ingredients.filter(
                item => !acceptedSubstitutions.has(item)
            );
            onAddToShoppingList(itemsToAdd);
        } else {
            alert("Shopping List feature coming soon!");
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 pb-20">
            <Button variant="ghost" onClick={() => navigate('/recipes')} className="mb-6 pl-0 hover:bg-transparent hover:text-cafe-primary">
                <ArrowLeft size={20} /> Back to Menu
            </Button>

            <div className="card overflow-hidden p-0 mb-8">
                <div className="h-64 md:h-80 relative">
                    <img
                        src={recipe.image || getFallbackImage()}
                        alt={recipe.name}
                        className="w-full h-full object-cover"
                        onError={(e) => e.target.src = getFallbackImage()}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                        <div>
                            <h1 className="text-4xl font-black text-white mb-2 shadow-sm">{recipe.name}</h1>
                            <div className="flex gap-4 text-white/90 font-medium">
                                <span className="flex items-center gap-1"><Clock size={16} /> {recipe.prep_time}</span>
                                <span className="flex items-center gap-1"><Flame size={16} /> {recipe.calories} kcal</span>
                                <span className="flex items-center gap-1"><PieChart size={16} /> {recipe.difficulty}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8 bg-white">
                    <div className="flex flex-wrap justify-between items-center gap-4 mb-8 pb-8 border-b-2 border-cafe-light">
                        <div>
                            {remainingMissingCount > 0 ? (
                                <p className="text-cafe-danger font-bold flex items-center gap-2">
                                    ⚠️ Missing {remainingMissingCount} item{remainingMissingCount !== 1 ? 's' : ''}
                                </p>
                            ) : (
                                <p className="text-green-600 font-bold flex items-center gap-2">
                                    <CheckCircle size={20} /> You have everything!
                                </p>
                            )}
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={handleCooked} className="bg-green-500 hover:bg-green-600 text-white shadow-green-200">
                                <Trophy size={18} /> I Cooked This!
                            </Button>
                            {remainingMissingCount > 0 && (
                                <Button onClick={handleAddToShoppingList} className="bg-orange-500 hover:bg-orange-600">
                                    Add Missing 🛒
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-[1fr_1.5fr] gap-12">
                        {/* Ingredients Column */}
                        <div>
                            <h3 className="text-2xl font-black text-cafe-dark mb-6">Ingredients 🥕</h3>
                            <ul className="space-y-3">
                                {recipe.ingredients.map((ing, i) => {
                                    const isMissing = recipe.missing_ingredients.includes(ing);
                                    const isSubstituted = acceptedSubstitutions.has(ing);
                                    const substitute = (recipe.substitutes && recipe.substitutes[ing]) || GLOBAL_SUBSTITUTIONS[ing.toLowerCase()];

                                    return (
                                        <li key={i} className={`p-3 rounded-xl border-l-4 ${isMissing && !isSubstituted ? 'border-red-400 bg-red-50' : 'border-green-400 bg-green-50/50'}`}>
                                            <div className="font-medium text-cafe-dark">
                                                {ing}
                                                {isMissing && !isSubstituted && <span className="ml-2 text-xs font-bold text-red-500 uppercase">Missing</span>}
                                            </div>

                                            {isMissing && !isSubstituted && substitute && (
                                                <div className="mt-2 text-sm">
                                                    <span className="text-cafe-muted italic">Try: {substitute}</span>
                                                    <button
                                                        onClick={() => handleAcceptSubstitution(ing)}
                                                        className="ml-2 text-blue-600 font-bold hover:underline text-xs"
                                                    >
                                                        Use This
                                                    </button>
                                                </div>
                                            )}
                                            {isSubstituted && (
                                                <div className="mt-1 text-sm text-green-600 font-medium flex items-center gap-1">
                                                    🔄 Using {substitute}
                                                </div>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* Instructions Column */}
                        <div>
                            <h3 className="text-2xl font-black text-cafe-dark mb-6">Instructions 👩‍🍳</h3>
                            <div className="space-y-6">
                                {(recipe.steps || (recipe.instructions ? [recipe.instructions] : [])).map((step, i) => (
                                    <div
                                        key={i}
                                        onClick={() => handleSpeakStep(step, i)}
                                        className={`
                                            p-6 rounded-2xl border-2 transition-all cursor-pointer group hover:shadow-md
                                            ${speakingStep === i ? 'border-cafe-primary bg-orange-50 ring-2 ring-cafe-primary/20' : 'border-cafe-light bg-white hover:border-cafe-primary/30'}
                                        `}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="w-8 h-8 rounded-full bg-cafe-bg text-cafe-dark font-bold flex items-center justify-center text-sm">
                                                {i + 1}
                                            </span>
                                            <button className="text-cafe-muted group-hover:text-cafe-primary transition-colors">
                                                {speakingStep === i ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                            </button>
                                        </div>
                                        <p className="text-lg leading-relaxed text-cafe-dark/90">{step}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetail;
