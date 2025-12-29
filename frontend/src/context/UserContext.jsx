import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    // Persistent State initialization
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('fridgechef_user');
        return saved ? JSON.parse(saved) : {
            xp: 0,
            level: 1,
            coins: 0,
            streak: 0,
            recipesCooked: 0,
            lastVisit: new Date().toDateString(),
            unlockedItems: ['default_theme']
        };
    });

    const [dailyGoals, setDailyGoals] = useState(() => {
        const saved = localStorage.getItem('fridgechef_goals');
        // Simple mock goals for now, reset daily in real app
        return saved ? JSON.parse(saved) : [
            { id: 1, text: "Scan 3 Ingredients", target: 3, current: 0, completed: false, reward: 50 },
            { id: 2, text: "Cook a Breakfast", target: 1, current: 0, completed: false, reward: 100 },
        ];
    });

    // Persistence Effect
    useEffect(() => {
        localStorage.setItem('fridgechef_user', JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        localStorage.setItem('fridgechef_goals', JSON.stringify(dailyGoals));
    }, [dailyGoals]);

    // Level Up Logic
    const XP_TO_LEVEL = 100 * user.level; // Simple scaling

    const addXp = (amount) => {
        setUser(prev => {
            let newXp = prev.xp + amount;
            let newLevel = prev.level;
            let newCoins = prev.coins;

            // Check Level Up
            if (newXp >= XP_TO_LEVEL) {
                newXp -= XP_TO_LEVEL;
                newLevel += 1;
                newCoins += 50; // Level up bonus
                alert(`🎉 LEVELED UP! You are now Level ${newLevel}! (+50 coins)`);
            }

            return { ...prev, xp: newXp, level: newLevel, coins: newCoins };
        });
    };

    const addCoins = (amount) => {
        setUser(prev => ({ ...prev, coins: prev.coins + amount }));
    };

    const incrementStat = (statName, amount = 1) => {
        setUser(prev => ({ ...prev, [statName]: (prev[statName] || 0) + amount }));
    };

    return (
        <UserContext.Provider value={{ user, dailyGoals, addXp, addCoins, incrementStat }}>
            {children}
        </UserContext.Provider>
    );
};
