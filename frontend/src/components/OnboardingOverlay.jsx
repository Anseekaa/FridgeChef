import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import { ChefHat } from 'lucide-react';

const OnboardingOverlay = () => {
    const [step, setStep] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const hasSeen = localStorage.getItem('fridgechef_onboarding_seen');
        if (!hasSeen) {
            setIsVisible(true);
        }
    }, []);

    const handleNext = () => {
        if (step < 2) {
            setStep(step + 1);
        } else {
            setIsVisible(false);
            localStorage.setItem('fridgechef_onboarding_seen', 'true');
        }
    };

    const steps = [
        {
            title: "Welcome to FridgeChef! 👨‍🍳",
            desc: "I'm your AI Sous-Chef. I'll turn your leftover ingredients into 5-star meals!",
            emoji: "👋"
        },
        {
            title: "Scan Your Fridge 📸",
            desc: "Upload a photo of your fridge or pantry. I'll detect what you have instantly.",
            emoji: "🥕"
        },
        {
            title: "Level Up & Earn 🏆",
            desc: "Cook recipes to earn XP and Coins. Unlock cool themes and hats in the store!",
            emoji: "⭐"
        }
    ];

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-6">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                layout
                className="bg-white rounded-3xl p-8 max-w-sm w-full text-center border-4 border-cafe-bg shadow-2xl"
            >
                <div className="text-6xl mb-6 bg-cafe-light w-24 h-24 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    {steps[step].emoji}
                </div>

                <h2 className="text-2xl font-black text-cafe-dark mb-4">{steps[step].title}</h2>
                <p className="text-cafe-muted font-medium mb-8 leading-relaxed">
                    {steps[step].desc}
                </p>

                <div className="flex gap-2 justify-center mb-8">
                    {[0, 1, 2].map(i => (
                        <div key={i} className={`h-2 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-cafe-primary' : 'w-2 bg-cafe-bg'}`} />
                    ))}
                </div>

                <Button onClick={handleNext} className="w-full justify-center">
                    {step === 2 ? "Let's Cook! 🚀" : "Next ✨"}
                </Button>
            </motion.div>
        </div>
    );
};

export default OnboardingOverlay;
