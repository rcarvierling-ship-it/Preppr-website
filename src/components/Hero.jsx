import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const Hero = () => {
    return (
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-br from-white via-gray-50 to-emerald-50/30">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">

                    {/* Text Content */}
                    <div className="flex-1 text-center md:text-left z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center gap-2 bg-emerald-100/50 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium mb-6">
                                <Star size={16} className="fill-emerald-700" />
                                <span>#1 AI Meal Planner</span>
                            </div>

                            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] mb-6 tracking-tight">
                                Plan your week <br />
                                <span className="text-emerald-500">in seconds.</span>
                            </h1>

                            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                                Cook what you already have. Spend less. Waste less. The only meal planner that thinks for you.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                                <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-medium flex items-center gap-3 hover:bg-gray-800 transition-all transform hover:-translate-y-1 shadow-xl shadow-gray-900/20 w-full sm:w-auto">

                                    <span className="text-left">
                                        <div className="text-[10px] uppercase font-semibold opacity-80">Download on the</div>
                                        <div className="text-lg font-bold leading-none">App Store</div>
                                    </span>
                                </button>
                                <button className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-medium flex items-center gap-3 hover:bg-gray-50 transition-all transform hover:-translate-y-1 w-full sm:w-auto">

                                    <span className="text-left">
                                        <div className="text-[10px] uppercase font-semibold opacity-60">Get it on</div>
                                        <div className="text-lg font-bold leading-none">Google Play</div>
                                    </span>
                                </button>
                            </div>

                            <div className="mt-8 flex items-center gap-4 justify-center md:justify-start text-sm text-gray-500">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white" />
                                    ))}
                                </div>
                                <p>Loved by 50,000+ home cooks</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Hero Image / Mockup */}
                    <div className="flex-1 relative">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="relative z-10"
                        >
                            {/* Abstract Phone Shape for now */}
                            <div className="w-[300px] h-[600px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 mx-auto shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-2xl z-20"></div>
                                <div className="w-full h-full bg-white relative">
                                    {/* Mock UI Content */}
                                    <div className="p-6 pt-12 space-y-4">
                                        <div className="h-8 w-2/3 bg-gray-100 rounded animate-pulse" />
                                        <div className="space-y-3 pt-4">
                                            <div className="h-32 bg-emerald-50 rounded-2xl border border-emerald-100 p-4">
                                                <div className="h-4 w-1/2 bg-emerald-200/50 rounded mb-2" />
                                                <div className="h-4 w-1/3 bg-emerald-200/30 rounded" />
                                            </div>
                                            <div className="h-32 bg-gray-50 rounded-2xl border border-gray-100 p-4">
                                                <div className="h-4 w-1/2 bg-gray-200/50 rounded mb-2" />
                                                <div className="h-4 w-1/3 bg-gray-200/30 rounded" />
                                            </div>
                                        </div>
                                    </div>
                                    {/* Floating Action Button */}
                                    <div className="absolute bottom-6 right-6 w-14 h-14 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/40 flex items-center justify-center text-white">
                                        <ArrowRight size={24} />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-emerald-500/10 blur-[100px] rounded-full"></div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
