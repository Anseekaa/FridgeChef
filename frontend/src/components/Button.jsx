import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Button = ({ children, onClick, variant = 'primary', className, ...props }) => {
    const variants = {
        primary: "bg-cafe-primary text-white hover:bg-cafe-dark/90 hover:scale-105 active:scale-95 shadow-md",
        secondary: "bg-white text-cafe-dark border-2 border-cafe-bg hover:bg-cafe-bg/20 active:scale-95",
        accent: "bg-cafe-accent text-cafe-dark hover:brightness-105 hover:scale-105 active:scale-95 shadow-md",
        ghost: "bg-transparent text-cafe-dark hover:bg-cafe-bg/50",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={cn(
                "py-3 px-6 rounded-2xl font-bold transition-all duration-200 flex items-center justify-center gap-2",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
