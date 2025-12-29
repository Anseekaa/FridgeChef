import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, Smile, PartyPopper, Flame } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Mascot = () => {
    const { user } = useUser();
    const [mood, setMood] = useState('idle'); // idle, happy, excited
    const [message, setMessage] = useState('');

    useEffect(() => {
        // React to level up logic could go here if we tracked level changes locally
        // For now, let's just show a friendly message on mount based on time
        const hour = new Date().getHours();
        if (hour < 12) showMessage(`Good morning! Time to cook? 🍳`, 5000);
        else if (hour < 18) showMessage("Need a snack idea? 🥪", 5000);
        else showMessage("Dinner time! 🥗", 5000);
    }, []);

    const showMessage = (msg, duration = 3000) => {
        setMessage(msg);
        setMood('happy');
        setTimeout(() => {
            setMessage('');
            setMood('idle');
        }, duration);
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end pointer-events-none">
            <AnimatePresence>
                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                        className="bg-white border-2 border-cafe-primary text-cafe-dark p-3 rounded-2xl rounded-br-none shadow-lg mb-2 max-w-[200px] text-sm font-bold speech-bubble"
                    >
                        {message}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-cafe-primary text-white p-3 rounded-full shadow-xl cursor-pointer pointer-events-auto border-4 border-white"
                onClick={() => showMessage("I'm your Chef Buddy! 👨‍🍳", 2000)}
            >
                {mood === 'idle' && <ChefHat size={32} />}
                {mood === 'happy' && <Smile size={32} />}
                {mood === 'excited' && <PartyPopper size={32} />}
            </motion.div>
        </div>
    );
};

export default Mascot;
