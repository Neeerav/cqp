import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Zap, Bug, TestTube2, Globe, Shield } from 'lucide-react';

const LandingPage = ({ onGetStarted }) => {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            {/* Header */}
            <header className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full border-b border-border">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                        <TestTube2 className="w-6 h-6 text-background" strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-foreground">Sauce Labs</h1>
                        <p className="text-xs text-gray-400">Continuous Testing Platform</p>
                    </div>
                </div>
                <button
                    onClick={onGetStarted}
                    className="px-6 py-2.5 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-all font-medium text-sm"
                >
                    Sign In
                </button>
            </header>

            {/* Hero */}
            <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] -z-10" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                        <Zap size={16} />
                        Trusted by 1000+ teams worldwide
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight max-w-4xl"
                >
                    Test Smarter, Ship{' '}
                    <span className="text-primary">Faster</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed"
                >
                    The world's most comprehensive continuous testing platform. Run tests at scale across thousands of browser and device combinations with real-time error monitoring.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex gap-4 mb-20"
                >
                    <button
                        onClick={onGetStarted}
                        className="group px-8 py-4 rounded-lg bg-primary hover:bg-success text-background font-bold text-base flex items-center gap-2 transition-all shadow-lg shadow-primary/25"
                    >
                        Get Started Free
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </button>
                    <button className="px-8 py-4 rounded-lg bg-surface hover:bg-surface-hover border border-border text-foreground font-medium text-base transition-all">
                        Watch Demo
                    </button>
                </motion.div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
                    <FeatureCard
                        icon={<TestTube2 className="text-primary" />}
                        title="Cross-Browser Testing"
                        description="Test on 2000+ real browsers and devices. Ensure perfect compatibility everywhere."
                    />
                    <FeatureCard
                        icon={<Bug className="text-error" />}
                        title="Error Monitoring"
                        description="Capture full stack traces, network logs, and video recordings for every failure."
                    />
                    <FeatureCard
                        icon={<Zap className="text-warning" />}
                        title="Parallel Execution"
                        description="Run thousands of tests simultaneously. Get results in seconds, not hours."
                    />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto w-full mt-20 pt-12 border-t border-border">
                    <StatItem value="2000+" label="Browsers & Devices" />
                    <StatItem value="99.9%" label="Uptime SLA" />
                    <StatItem value="4M+" label="Tests per Day" />
                </div>
            </main>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="glass-card p-6 rounded-xl text-left"
    >
        <div className="w-12 h-12 rounded-lg bg-surface-hover flex items-center justify-center mb-4">
            {React.cloneElement(icon, { size: 24, strokeWidth: 2 })}
        </div>
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
);

const StatItem = ({ value, label }) => (
    <div className="text-center">
        <div className="text-3xl font-bold text-primary mb-1">{value}</div>
        <div className="text-sm text-gray-400">{label}</div>
    </div>
);

export default LandingPage;
