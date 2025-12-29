import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { Check, Clipboard, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ShoppingList = ({ items = [] }) => {
    const navigate = useNavigate();
    // Local state to track checked items (by index to handle duplicates)
    const [checkedIndices, setCheckedIndices] = useState(new Set());

    const handleToggle = (index) => {
        const newSet = new Set(checkedIndices);
        if (newSet.has(index)) {
            newSet.delete(index);
        } else {
            newSet.add(index);
        }
        setCheckedIndices(newSet);
    };

    const handleCopy = () => {
        if (items.length === 0) return;
        const text = items.map(item => `- ${item}`).join('\n');
        navigator.clipboard.writeText(text);
        alert("List copied to clipboard! 📋");
    };

    return (
        <div className="max-w-3xl mx-auto px-6 py-8 pb-20">
            <Button variant="ghost" onClick={() => navigate('/recipes')} className="mb-6 pl-0 hover:bg-transparent hover:text-cafe-primary">
                <ArrowLeft size={20} /> Back to Menu
            </Button>

            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-4xl font-black text-cafe-dark transform -rotate-2 inline-block bg-cafe-accent px-4 py-1 rounded-sm shadow-sm">Shopping List</h2>
                    <p className="text-cafe-muted mt-4 ml-2 font-medium">Don't forget these! 🛒</p>
                </div>
                <Button variant="secondary" size="sm" onClick={handleCopy} className="text-sm">
                    <Clipboard size={16} /> Copy All
                </Button>
            </div>

            <div className="grid gap-4">
                <AnimatePresence>
                    {items.map((item, index) => {
                        const isChecked = checkedIndices.has(index);
                        return (
                            <motion.div
                                key={index}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`
                                    flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer shadow-sm
                                    ${isChecked
                                        ? 'bg-cafe-bg/50 border-transparent opacity-60'
                                        : 'bg-yellow-50 border-yellow-200 rotate-0 hover:-rotate-1 hover:shadow-md'
                                    }
                                `}
                                onClick={() => handleToggle(index)}
                            >
                                <div className={`
                                    w-6 h-6 rounded-md border-2 mr-4 flex items-center justify-center transition-colors
                                    ${isChecked ? 'bg-cafe-primary border-cafe-primary text-white' : 'border-cafe-primary/30'}
                                `}>
                                    {isChecked && <Check size={14} strokeWidth={4} />}
                                </div>
                                <span className={`text-lg font-bold ${isChecked ? 'line-through text-cafe-muted' : 'text-cafe-dark'}`}>
                                    {item}
                                </span>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {items.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-cafe-bg">
                    <p className="text-2xl text-cafe-muted/50 font-bold">Your list is empty! 🎉</p>
                    <p className="mt-2 text-cafe-muted">Add ingredients from recipes to see them here.</p>
                </div>
            )}
        </div>
    );
};

export default ShoppingList;
