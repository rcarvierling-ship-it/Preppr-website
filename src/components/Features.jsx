import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShoppingCart, RefreshCw, Wallet, Bell, Utensils } from 'lucide-react';

const features = [
    {
        icon: <Sparkles className="w-6 h-6 text-emerald-600" />,
        title: 'AI Weekly Planning',
        description: 'Get a balanced meal plan instantly. No more decision fatigue.'
    },
    {
        icon: <Utensils className="w-6 h-6 text-emerald-600" />,
        title: 'Ingredient-Based',
        description: 'Generate recipes based on what you already have in your fridge.'
    },
    {
        icon: <RefreshCw className="w-6 h-6 text-emerald-600" />,
        title: 'Smart Swaps',
        description: 'Don’t like a suggestion? Swap it out with one tap.'
    },
    {
        icon: <Wallet className="w-6 h-6 text-emerald-600" />,
        title: 'Budget Planning',
        description: 'Set your budget and we’ll optimize your grocery list to fit.'
    },
    {
        icon: <Bell className="w-6 h-6 text-emerald-600" />,
        title: 'Leftover Alerts',
        description: 'Reminders to use up ingredients before they go bad.'
    },
    {
        icon: <ShoppingCart className="w-6 h-6 text-emerald-600" />,
        title: 'Auto-Grocery List',
        description: 'Recipes automatically turn into an organized shopping list.'
    }
];

const Features = () => {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">The smartest way to eat.</h2>
                    <p className="text-gray-500 text-lg">Everything you need to streamline your kitchen routine and save money.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                        >
                            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
