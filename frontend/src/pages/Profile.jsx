import React from 'react';
import { useUser } from '../context/UserContext';
import Header from '../components/Header';
import { Trophy, Flame, Coins, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user, dailyGoals } = useUser();

    return (
        <div className="min-h-screen pb-20">
            <Header />
            <div className="max-w-4xl mx-auto px-6 pt-8">

                {/* User Header */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border-2 border-cafe-bg mb-8 flex flex-col md:flex-row items-center gap-8">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-cafe-bg flex items-center justify-center text-6xl shadow-inner border-4 border-cafe-primary">
                            👨‍🍳
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-cafe-primary text-white font-bold px-3 py-1 rounded-full shadow-md">
                            Lvl {user.level}
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-3xl font-black text-cafe-dark mb-2">Chef Anshika</h1>
                        <p className="text-cafe-muted font-medium mb-4">Master of the Fridge • Joined Dec 2025</p>

                        {/* XP Bar */}
                        <div className="relative h-6 bg-cafe-light rounded-full overflow-hidden border border-cafe-bg">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(user.xp / (100 * user.level)) * 100}%` }}
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-cafe-primary to-cafe-accent"
                            />
                            <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-cafe-dark drop-shadow-sm">
                                {user.xp} / {100 * user.level} XP
                            </span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <StatCard icon={<Flame size={24} />} label="Day Streak" value={user.streak} color="text-orange-500" bg="bg-orange-50" />
                    <StatCard icon={<Coins size={24} />} label="Coins" value={user.coins} color="text-yellow-600" bg="bg-yellow-50" />
                    <StatCard icon={<Trophy size={24} />} label="Recipes Cooked" value={user.recipesCooked} color="text-purple-600" bg="bg-purple-50" />
                    <StatCard icon={<Clock size={24} />} label="Hours Saved" value="12.5" color="text-blue-600" bg="bg-blue-50" />
                </div>

                {/* Daily Goals */}
                <h2 className="text-2xl font-black text-cafe-dark mb-6 flex items-center gap-2">
                    <Star className="text-cafe-accent fill-cafe-accent" /> Daily Goals
                </h2>
                <div className="grid gap-4">
                    {dailyGoals.map(goal => (
                        <div key={goal.id} className="bg-white p-6 rounded-2xl border-2 border-cafe-bg flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${goal.completed ? 'bg-green-100 border-green-300 text-green-600' : 'bg-gray-50 border-gray-200 text-gray-300'
                                    }`}>
                                    {goal.completed && <Trophy size={16} />}
                                </div>
                                <div>
                                    <h3 className={`font-bold text-lg ${goal.completed ? 'text-cafe-dark' : 'text-cafe-muted'}`}>
                                        {goal.text}
                                    </h3>
                                    <p className="text-xs text-cafe-muted font-bold uppercase tracking-wider">
                                        Reward: {goal.reward} Coins
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="font-black text-xl text-cafe-primary">
                                    {goal.current}/{goal.target}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color, bg }) => (
    <div className={`${bg} p-6 rounded-2xl border border-transparent hover:border-black/5 transition-colors`}>
        <div className={`mb-2 ${color}`}>{icon}</div>
        <div className="text-3xl font-black text-cafe-dark mb-1">{value}</div>
        <div className="text-xs font-bold text-cafe-muted uppercase tracking-wider">{label}</div>
    </div>
);

export default Profile;
