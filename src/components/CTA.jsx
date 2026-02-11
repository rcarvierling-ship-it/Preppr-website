import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
    return (
        <section className="py-24 bg-emerald-600 text-white overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[-50%] left-[-20%] w-[80%] h-[200%] bg-emerald-500/30 rotate-12 blur-3xl rounded-full"></div>
                <div className="absolute bottom-[-50%] right-[-20%] w-[80%] h-[200%] bg-emerald-400/20 -rotate-12 blur-3xl rounded-full"></div>
            </div>

            <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Start prepping smarter.</h2>
                    <p className="text-emerald-100 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                        Join thousands of home cooks saving time, money, and food with Preppr. Your kitchen, upgraded.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all transform hover:-translate-y-1 shadow-lg w-full sm:w-auto">
                            Download for iOS
                        </button>
                        <button className="bg-emerald-700 text-white border border-emerald-500 px-8 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all transform hover:-translate-y-1 w-full sm:w-auto">
                            Download for Android
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
