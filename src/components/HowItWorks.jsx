import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ShoppingBag, ChefHat } from 'lucide-react';

const steps = [
    {
        icon: <Calendar className="w-8 h-8 text-white" />,
        title: 'Plan',
        description: 'Tell Preppr your dietary preferences and what ingredients you have.',
        color: 'bg-emerald-500'
    },
    {
        icon: <ShoppingBag className="w-8 h-8 text-white" />,
        title: 'Shop',
        description: 'We generate an optimized grocery list. Buy only what you need.',
        color: 'bg-emerald-600'
    },
    {
        icon: <ChefHat className="w-8 h-8 text-white" />,
        title: 'Cook',
        description: 'Follow easy, step-by-step recipes and enjoy your meals.',
        color: 'bg-gray-900'
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">How it works</h2>
                    <p className="text-gray-500 text-lg">Three simple steps to mealtime mastery.</p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Connector Line (Desktop only) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="flex flex-col items-center text-center"
                        >
                            <div className={`w-24 h-24 rounded-3xl ${step.color} flex items-center justify-center shadow-xl shadow-gray-200 mb-8 transform hover:scale-105 transition-transform duration-300`}>
                                {step.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                            <p className="text-gray-500 leading-relaxed max-w-sm">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
