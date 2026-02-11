import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing = () => {
    return (
        <section id="pricing" className="py-24 bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Simple pricing.</h2>
                    <p className="text-gray-400 text-lg">Start for free, upgrade for power.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Free Tier */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-gray-800 rounded-3xl p-8 border border-gray-700 hover:border-gray-600 transition-colors"
                    >
                        <div className="mb-8">
                            <h3 className="text-xl font-bold mb-2">Free</h3>
                            <div className="text-4xl font-bold mb-2">$0<span className="text-lg text-gray-400 font-normal">/mo</span></div>
                            <p className="text-gray-400">Perfect for getting started.</p>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {[
                                'Weekly meal plan (3 days)',
                                'Basic grocery list',
                                'Pantry tracking (up to 20 items)',
                                'Access to 100+ recipes'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <Check className="w-5 h-5 text-gray-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl border border-gray-600 font-bold hover:bg-gray-700 transition-all">
                            Get Started
                        </button>
                    </motion.div>

                    {/* Pro Tier */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-emerald-600 rounded-3xl p-8 border border-emerald-500 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 bg-emerald-500 px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-wider">
                            Popular
                        </div>
                        <div className="mb-8">
                            <h3 className="text-xl font-bold mb-2">Preppr Pro</h3>
                            <div className="text-4xl font-bold mb-2">$6.99<span className="text-lg text-emerald-200 font-normal">/mo</span></div>
                            <p className="text-emerald-100">For the serious home cook.</p>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {[
                                'Unlimited weekly meal plans',
                                'Smart grocery list optimization',
                                'Unlimited pantry tracking',
                                'Full recipe database access',
                                'Leftover alerts & waste tracking'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-white">
                                    <Check className="w-5 h-5 text-emerald-200" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl bg-white text-emerald-600 font-bold hover:bg-emerald-50 transition-all shadow-lg">
                            Start Free Trial
                        </button>
                        <p className="text-center text-xs text-emerald-200 mt-4">Or save 40% with yearly billing ($49.99/yr)</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
