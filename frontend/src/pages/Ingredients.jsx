import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import IngredientTag from '../components/IngredientTag';
import { Plus, ArrowRight } from 'lucide-react';

const Ingredients = ({ ingredients, onConfirm, onBack }) => {
    const [items, setItems] = useState(ingredients);
    const [inputValue, setInputValue] = useState('');

    const handleRemove = (item) => {
        setItems(items.filter(i => i !== item));
    };

    const handleAdd = () => {
        if (inputValue.trim() && !items.includes(inputValue.trim())) {
            setItems([...items, inputValue.trim()]);
            setInputValue('');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
                <p className="text-cafe-primary font-bold uppercase tracking-widest text-sm mb-2">Step 2 of 3</p>
                <h2 className="text-3xl font-black text-cafe-dark">Verify Ingredients 🥕</h2>
                <p className="text-cafe-muted mt-2">Did we miss anything?</p>
            </div>

            <div className="card mb-8">
                <div className="flex flex-wrap gap-3 justify-center min-h-[100px] content-center">
                    <AnimatePresence>
                        {items.length > 0 ? (
                            items.map(item => (
                                <IngredientTag key={item} label={item} onRemove={() => handleRemove(item)} />
                            ))
                        ) : (
                            <p className="text-cafe-muted italic">No ingredients found. Add some below!</p>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="flex gap-4 mb-12 max-w-md mx-auto">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                    placeholder="Add an ingredient..."
                    className="flex-1 px-4 py-3 rounded-xl border-2 border-cafe-bg focus:border-cafe-primary outline-none transition-colors font-medium text-cafe-dark placeholder-cafe-muted/50"
                />
                <Button variant="secondary" onClick={handleAdd} className="aspect-square p-0 w-12 flex items-center justify-center">
                    <Plus size={24} />
                </Button>
            </div>

            <div className="flex justify-between items-center gap-4">
                <Button variant="ghost" onClick={onBack}>← Back</Button>
                <Button onClick={() => onConfirm(items)} className="group">
                    Find Recipes
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Button>
            </div>
        </div>
    );
};

export default Ingredients;
