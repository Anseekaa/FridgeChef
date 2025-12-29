import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const IngredientTag = ({ label, onRemove }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="inline-flex items-center gap-2 bg-white border-2 border-cafe-bg px-4 py-2 rounded-full text-cafe-dark font-bold shadow-sm hover:border-cafe-accent transition-colors cursor-default"
        >
            <span>{label}</span>
            <button
                onClick={onRemove}
                className="p-1 rounded-full hover:bg-red-100 text-cafe-muted hover:text-red-500 transition-colors"
                title="Remove"
            >
                <X size={14} strokeWidth={3} />
            </button>
        </motion.div>
    );
};

export default IngredientTag;
