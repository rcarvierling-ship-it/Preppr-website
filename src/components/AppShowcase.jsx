import React from 'react';
import { motion } from 'framer-motion';

const AppShowcase = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Text Content */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight">
                                Your kitchen, <span className="text-emerald-500">organized.</span>
                            </h2>
                            <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                                Preppr isn't just a recipe app. It's a complete kitchen operating system. From inventory management to smart shopping lists, we handle the logistics so you can enjoy the cooking.
                            </p>

                            <ul className="space-y-4">
                                {[
                                    'Real-time pantry tracking',
                                    'Instant recipe generation based on inventory',
                                    'One-click grocery list export',
                                    'Nutritional analysis for every meal'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                                        <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Mockup */}
                    <div className="lg:w-1/2 relative lg:h-[600px] flex items-center justify-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative z-10 w-full max-w-sm"
                        >
                            {/* Phone Mockup Frame */}
                            <div className="bg-gray-900 rounded-[3rem] p-4 shadow-2xl border-[4px] border-gray-800">
                                <div className="bg-white rounded-[2.5rem] overflow-hidden h-[600px] w-full relative">
                                    {/* Status Bar */}
                                    <div className="h-8 bg-white w-full absolute top-0 z-20 flex justify-between px-6 items-center">
                                        <div className="text-xs font-bold">9:41</div>
                                        <div className="flex gap-1">
                                            <div className="w-4 h-2.5 bg-black rounded-sm" />
                                            <div className="w-4 h-2.5 bg-black rounded-sm" />
                                        </div>
                                    </div>

                                    {/* App Content */}
                                    <div className="pt-12 px-6 h-full bg-gray-50 flex flex-col">
                                        <div className="flex justify-between items-center mb-6">
                                            <div>
                                                <div className="text-sm text-gray-500">Good evening,</div>
                                                <div className="text-xl font-bold">Alex</div>
                                            </div>
                                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                        </div>

                                        {/* Weekly Plan Card */}
                                        <div className="bg-emerald-500 text-white rounded-2xl p-6 shadow-lg shadow-emerald-500/20 mb-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <div className="text-emerald-100 text-sm font-medium mb-1">Tonight's Dinner</div>
                                                    <div className="text-2xl font-bold">Lemon Herb Chicken</div>
                                                </div>
                                                <div className="bg-white/20 p-2 rounded-lg">
                                                    <span className="text-xl">🍗</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 text-sm font-medium text-emerald-50">
                                                <span className="flex items-center gap-1">⏱️ 30m</span>
                                                <span className="flex items-center gap-1">🔥 450 kcal</span>
                                            </div>
                                        </div>

                                        {/* Stats Grid */}
                                        <div className="grid grid-cols-2 gap-4 mb-6">
                                            <div className="bg-white p-4 rounded-2xl border border-gray-100">
                                                <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
                                                <div className="text-sm text-gray-500">Recipes Saved</div>
                                            </div>
                                            <div className="bg-white p-4 rounded-2xl border border-gray-100">
                                                <div className="text-2xl font-bold text-gray-900 mb-1">$45</div>
                                                <div className="text-sm text-gray-500">Saved this week</div>
                                            </div>
                                        </div>

                                        {/* Recent List */}
                                        <div className="flex-1">
                                            <div className="text-sm font-bold text-gray-900 mb-4">Your Pantry</div>
                                            <div className="space-y-3">
                                                {[1, 2, 3].map(i => (
                                                    <div key={i} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-gray-100 rounded-lg" />
                                                        <div className="flex-1">
                                                            <div className="h-4 w-24 bg-gray-200 rounded mb-1" />
                                                            <div className="h-3 w-16 bg-gray-100 rounded" />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bottom Nav */}
                                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex justify-around items-center px-6 pb-2">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className={`w-6 h-6 rounded-full ${i === 1 ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Decoration */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-emerald-100 to-blue-50 blur-3xl -z-10 rounded-full opacity-60" />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
