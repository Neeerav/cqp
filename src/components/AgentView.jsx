import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Check, Code, Terminal, X, CheckCircle, Sparkles } from 'lucide-react';

const AgentView = ({ isOpen, onClose, error }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (isOpen) {
            setStep(0);
            const timer1 = setTimeout(() => setStep(1), 1500);
            const timer2 = setTimeout(() => setStep(2), 3500);
            return () => {
                clearTimeout(timer1);
                clearTimeout(timer2);
            };
        }
    }, [isOpen]);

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
                    className="bg-surface border border-border w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-border bg-surface-hover/50">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                                    <Bot className="text-primary" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold flex items-center gap-2">
                                        AI Remediation Agent
                                        <Sparkles size={16} className="text-primary" />
                                    </h2>
                                    <p className="text-sm text-gray-400">Analyzing: {error?.title || 'Error'}</p>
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

                    <div className="flex-1 flex overflow-hidden">
                        {/* Steps Sidebar */}
                        <div className="w-72 bg-background/50 p-6 border-r border-border space-y-6">
                            <StepItem
                                status={step > 0 ? 'complete' : step === 0 ? 'active' : 'pending'}
                                title="Analyze Stack Trace"
                                description="Parsing logs and context"
                            />
                            <StepItem
                                status={step > 1 ? 'complete' : step === 1 ? 'active' : 'pending'}
                                title="Identify Root Cause"
                                description="Locating source file"
                            />
                            <StepItem
                                status={step > 2 ? 'complete' : step === 2 ? 'active' : 'pending'}
                                title="Generate Fix"
                                description="Creating patch"
                            />
                            <StepItem
                                status={step === 3 ? 'complete' : 'pending'}
                                title="Verify Fix"
                                description="Running regression tests"
                            />
                        </div>

                        {/* Main Content Area */}
                        <div className="flex-1 p-6 overflow-auto bg-background/30">
                            {step === 0 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                                    <div className="font-mono text-sm bg-background border border-border p-4 rounded-lg text-gray-300">
                                        <div className="text-error mb-3 font-bold">Error: {error?.title || 'NullReferenceException'}</div>
                                        <div className="pl-4 border-l-2 border-error/30 space-y-1 text-xs">
                                            <div>at PaymentService.Process (PaymentService.cs:42)</div>
                                            <div>at CheckoutController.Submit (CheckoutController.cs:105)</div>
                                            <div className="text-gray-500">... 12 more lines</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-primary animate-pulse">
                                        <Bot size={16} />
                                        <span className="text-sm">Reading stack trace and correlating with recent commits...</span>
                                    </div>
                                </motion.div>
                            )}

                            {step >= 1 && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                    <div className="bg-success/10 border border-success/20 p-4 rounded-lg">
                                        <h3 className="font-bold text-success mb-2 flex items-center gap-2">
                                            <CheckCircle size={16} /> Root Cause Identified
                                        </h3>
                                        <p className="text-sm text-gray-300">
                                            The variable <code className="bg-background px-2 py-0.5 rounded text-primary font-mono text-xs">userContext</code> is null when calling <code className="bg-background px-2 py-0.5 rounded text-primary font-mono text-xs">ProcessPayment</code>. This happens only when the user is a guest.
                                        </p>
                                    </div>

                                    {step >= 2 && (
                                        <div className="border border-border rounded-lg overflow-hidden">
                                            <div className="bg-surface-hover px-4 py-3 border-b border-border flex justify-between items-center">
                                                <span className="text-sm font-medium flex items-center gap-2">
                                                    <Code size={16} /> PaymentService.cs
                                                </span>
                                                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">Proposed Change</span>
                                            </div>
                                            <div className="p-4 bg-background font-mono text-sm overflow-x-auto">
                                                <div className="text-gray-500 text-xs mb-2">39 | public void Process(Order order) {'{'}</div>
                                                <div className="text-gray-500 text-xs mb-2">40 |     var user = _userService.GetCurrent();</div>
                                                <div className="bg-error/10 text-error px-2 py-1 rounded mb-1 text-xs">- 41 |     if (user.HasSubscription)</div>
                                                <div className="bg-success/10 text-success px-2 py-1 rounded mb-2 text-xs">+ 41 |     if (user != null && user.HasSubscription)</div>
                                                <div className="text-gray-500 text-xs mb-2">42 |     {'{'}</div>
                                                <div className="text-gray-500 text-xs">43 |         ApplyDiscount(order);</div>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-border bg-surface-hover/50 flex justify-between items-center">
                        <div className="text-sm text-gray-400">
                            {step < 2 ? 'Analyzing error...' : 'Fix ready to apply'}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 rounded-lg hover:bg-surface border border-border transition-colors text-sm font-medium"
                            >
                                Dismiss
                            </button>
                            <button
                                disabled={step < 2}
                                onClick={() => setStep(3)}
                                className="px-6 py-2 rounded-lg bg-primary hover:bg-success text-background font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all text-sm"
                            >
                                {step === 3 ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                                        Verifying Fix...
                                    </>
                                ) : (
                                    <>
                                        <Terminal size={16} />
                                        Apply & Verify Fix
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const StepItem = ({ status, title, description }) => (
    <div className="flex gap-3">
        <div className={`mt-1 w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${status === 'complete' ? 'bg-success border-success text-background' :
                status === 'active' ? 'border-primary text-primary bg-primary/10' :
                    'border-border text-gray-600 bg-surface'
            }`}>
            {status === 'complete' ? (
                <Check size={16} strokeWidth={3} />
            ) : (
                <div className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-primary animate-pulse' : 'bg-transparent'}`} />
            )}
        </div>
        <div className="flex-1">
            <div className={`font-medium text-sm mb-0.5 ${status === 'pending' ? 'text-gray-500' : 'text-foreground'}`}>
                {title}
            </div>
            <div className="text-xs text-gray-500">{description}</div>
        </div>
    </div>
);

export default AgentView;
