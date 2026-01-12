import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Check, Zap } from 'lucide-react';
import { useIntegration } from '../context/IntegrationContext';

const UpgradeModal = ({ isOpen, onClose }) => {
    const { upgradeTier } = useIntegration();

    const handleUpgrade = () => {
        upgradeTier();
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-surface border border-border w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-border bg-gradient-to-r from-primary/10 to-info/10">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                                    <Sparkles className="text-primary" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold">Unlock AI Root Cause Analysis</h2>
                                    <p className="text-sm text-gray-400">Upgrade to Enterprise for advanced debugging</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-surface rounded-lg transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            {/* Free Tier */}
                            <div className="p-6 rounded-xl border border-border bg-background/50">
                                <div className="mb-4">
                                    <h3 className="text-lg font-bold mb-1">Free Tier</h3>
                                    <p className="text-2xl font-bold text-gray-400">$0<span className="text-sm">/month</span></p>
                                </div>
                                <ul className="space-y-3">
                                    <Feature text="Basic crash dumps" />
                                    <Feature text="Stack trace viewing" />
                                    <Feature text="Manual analysis" />
                                    <Feature text="Session correlation" />
                                    <Feature text="Limited to 100 crashes/month" disabled />
                                </ul>
                            </div>

                            {/* Enterprise Tier */}
                            <div className="p-6 rounded-xl border-2 border-primary bg-primary/5 relative">
                                <div className="absolute -top-3 right-4 px-3 py-1 rounded-full bg-primary text-background text-xs font-bold">
                                    RECOMMENDED
                                </div>
                                <div className="mb-4">
                                    <h3 className="text-lg font-bold mb-1 text-primary">Enterprise</h3>
                                    <p className="text-2xl font-bold">$299<span className="text-sm text-gray-400">/month</span></p>
                                </div>
                                <ul className="space-y-3">
                                    <Feature text="Everything in Free" highlighted />
                                    <Feature text="AI Root Cause Analysis" highlighted icon={<Sparkles size={14} />} />
                                    <Feature text="Automated fix suggestions" highlighted />
                                    <Feature text="Unlimited crashes" highlighted />
                                    <Feature text="Priority support" highlighted />
                                    <Feature text="Custom integrations" highlighted />
                                </ul>
                            </div>
                        </div>

                        {/* AI Feature Highlight */}
                        <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-info/10 border border-primary/20 mb-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                                    <Zap className="text-primary" size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold mb-2 flex items-center gap-2">
                                        AI Root Cause Analysis
                                        <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs">ENTERPRISE</span>
                                    </h3>
                                    <p className="text-sm text-gray-400 mb-3">
                                        Our AI analyzes crash patterns, correlates with code changes, and provides actionable
                                        insights to fix issues faster. Get automated root cause detection with 95% accuracy.
                                    </p>
                                    <div className="flex gap-4 text-xs">
                                        <div className="flex items-center gap-1">
                                            <Check size={12} className="text-success" />
                                            <span className="text-gray-400">Pattern Recognition</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Check size={12} className="text-success" />
                                            <span className="text-gray-400">Code Correlation</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Check size={12} className="text-success" />
                                            <span className="text-gray-400">Fix Suggestions</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-border bg-surface-hover/50 flex justify-between items-center">
                        <p className="text-sm text-gray-400">
                            30-day money-back guarantee • Cancel anytime
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 rounded-lg hover:bg-surface border border-border transition-colors text-sm font-medium"
                            >
                                Maybe Later
                            </button>
                            <button
                                onClick={handleUpgrade}
                                className="px-6 py-2 rounded-lg bg-primary hover:bg-success text-background font-bold transition-all text-sm flex items-center gap-2"
                            >
                                <Sparkles size={16} />
                                Upgrade to Enterprise
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const Feature = ({ text, disabled, highlighted, icon }) => (
    <li className={`flex items-center gap-2 text-sm ${disabled ? 'text-gray-600' : highlighted ? 'text-foreground font-medium' : 'text-gray-400'}`}>
        {icon || <Check size={14} className={disabled ? 'text-gray-600' : highlighted ? 'text-primary' : 'text-gray-500'} />}
        {text}
    </li>
);

export default UpgradeModal;
