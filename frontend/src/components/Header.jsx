import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, BookOpen, ChefHat, User, Store } from 'lucide-react';

const Header = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? "text-cafe-primary font-bold bg-white/50 rounded-lg" : "text-cafe-dark hover:text-cafe-primary";

    return (
        <header className="flex justify-between items-center py-6 px-6 max-w-6xl mx-auto">
            <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-cafe-primary text-white p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-md">
                    <ChefHat size={28} />
                </div>
                <h1 className="text-2xl font-black text-cafe-dark tracking-tight">FridgeChef</h1>
            </Link>

            <nav className="flex items-center gap-2 md:gap-6 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-cafe-bg shadow-sm">
                <NavLink to="/recipes" icon={<BookOpen size={20} />} label="Recipes" active={isActive('/recipes')} />
                <NavLink to="/shopping-list" icon={<ShoppingBag size={20} />} label="List" active={isActive('/shopping-list')} />
                <div className="w-px h-6 bg-cafe-muted/20 mx-1"></div>
                <NavLink to="/store" icon={<Store size={20} />} label="Store" active={isActive('/store')} />
                <NavLink to="/profile" icon={<User size={20} />} label="Chef" active={isActive('/profile')} />
            </nav>
        </header>
    );
};

const NavLink = ({ to, icon, label, active }) => (
    <Link to={to} className={`flex items-center gap-1.5 px-3 py-1.5 transition-all text-sm ${active}`}>
        {icon}
        <span className="hidden md:inline font-bold">{label}</span>
    </Link>
);

export default Header;
