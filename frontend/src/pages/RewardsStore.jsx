import React from 'react';
import Header from '../components/Header';
import { useUser } from '../context/UserContext';
import { ShoppingBag, Lock, Check } from 'lucide-react';
import Button from '../components/Button';

const RewardsStore = () => {
    const { user, addCoins, incrementStat } = useUser();

    // Mock Store Items
    const items = [
        { id: 'theme_dark', name: 'Midnight Cafe Theme', cost: 500, emoji: '🌙', type: 'theme' },
        { id: 'hat_gold', name: 'Golden Chef Hat', cost: 1000, emoji: '👑', type: 'accessory' },
        { id: 'mascot_dog', name: 'Sous-Chef Doggy', cost: 750, emoji: '🐶', type: 'mascot' },
        { id: 'recipe_pack_dessert', name: 'Secret Desserts Pack', cost: 300, emoji: '🧁', type: 'recipe' },
    ];

    const handleBuy = (item) => {
        if (user.coins >= item.cost) {
            addCoins(-item.cost);
            alert(`You bought ${item.name}! 🎉`);
            // In a real app, we'd update unlockedItems in context
        } else {
            alert("Not enough coins! Keep cooking! 🍳");
        }
    };

    return (
        <div className="min-h-screen pb-20">
            <Header />
            <div className="max-w-4xl mx-auto px-6 pt-8">

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-black text-cafe-dark mb-1">Rewards Store 🏪</h1>
                        <p className="text-cafe-muted font-medium">Spend your hard-earned coins!</p>
                    </div>
                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-black text-xl flex items-center gap-2 border-2 border-yellow-200">
                        🪙 {user.coins}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map(item => (
                        <div key={item.id} className="bg-white p-6 rounded-3xl border-2 border-cafe-bg shadow-sm hover:translate-y-1 transition-transform">
                            <div className="text-6xl mb-4 text-center bg-cafe-light w-24 h-24 rounded-full flex items-center justify-center mx-auto">
                                {item.emoji}
                            </div>
                            <h3 className="text-xl font-bold text-cafe-dark text-center mb-1">{item.name}</h3>
                            <p className="text-xs text-center text-cafe-muted font-bold uppercase tracking-wider mb-6">{item.type}</p>

                            <Button
                                onClick={() => handleBuy(item)}
                                className={`w-full flex justify-center items-center gap-2 ${user.coins >= item.cost ? 'bg-cafe-primary hover:bg-cafe-dark' : 'bg-gray-300 pointer-events-none'}`}
                            >
                                {user.coins >= item.cost ? (
                                    <>Buy for {item.cost} 🪙</>
                                ) : (
                                    <><Lock size={16} /> Need {item.cost}</>
                                )}
                            </Button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default RewardsStore;
