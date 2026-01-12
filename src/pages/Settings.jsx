import React from 'react';
import { Settings as SettingsIcon, Shield, Zap, CheckCircle, XCircle } from 'lucide-react';
import { useIntegration } from '../context/IntegrationContext';

const Settings = () => {
    const { backtraceEnabled, toggleBacktrace } = useIntegration();

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="border-b border-border bg-surface/50 backdrop-blur-sm">
                <div className="px-8 py-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <SettingsIcon className="text-primary" size={20} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold">Project Settings</h1>
                            <p className="text-gray-400">Configure your testing and debugging tools</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 max-w-5xl">
                {/* Crash & Error Reporting Section */}
                <div className="glass-card rounded-xl p-6 mb-6">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center">
                                <Shield className="text-error" size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold">Crash & Error Reporting</h2>
                                <p className="text-sm text-gray-400 mt-1">
                                    Integrate Backtrace for deep crash analysis and debugging
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Toggle Switch */}
                    <div className="border border-border rounded-lg p-6 bg-background/50">
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-lg font-bold">Enable Backtrace Debugging</h3>
                                    {backtraceEnabled && (
                                        <span className="px-2 py-0.5 rounded-full bg-success/20 text-success text-xs font-bold">
                                            ACTIVE
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-gray-400 mb-4">
                                    Connect your tests to Backtrace for automatic crash dump analysis,
                                    stack trace correlation, and AI-powered root cause detection.
                                </p>
                                <div className="flex items-center gap-2 text-sm">
                                    <Zap size={14} className="text-warning" />
                                    <span className="text-gray-400">2-minute setup • No code changes required</span>
                                </div>
                            </div>

                            {/* Toggle */}
                            <button
                                onClick={() => toggleBacktrace(!backtraceEnabled)}
                                className={`relative w-16 h-8 rounded-full transition-all ${backtraceEnabled ? 'bg-success' : 'bg-border'
                                    }`}
                            >
                                <div
                                    className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${backtraceEnabled ? 'left-9' : 'left-1'
                                        }`}
                                />
                            </button>
                        </div>

                        {/* Status */}
                        {backtraceEnabled && (
                            <div className="mt-6 pt-6 border-t border-border">
                                <div className="grid grid-cols-2 gap-4">
                                    <StatusItem
                                        icon={<CheckCircle className="text-success" size={16} />}
                                        label="Project Provisioned"
                                        value="backtrace-sl-demo"
                                    />
                                    <StatusItem
                                        icon={<CheckCircle className="text-success" size={16} />}
                                        label="API Key"
                                        value="bt_••••••••••••3a2f"
                                    />
                                    <StatusItem
                                        icon={<CheckCircle className="text-success" size={16} />}
                                        label="Crash Dumps"
                                        value="Auto-upload enabled"
                                    />
                                    <StatusItem
                                        icon={<CheckCircle className="text-success" size={16} />}
                                        label="Session Linking"
                                        value="Active"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Benefits */}
                    {!backtraceEnabled && (
                        <div className="mt-6 grid grid-cols-3 gap-4">
                            <BenefitCard
                                title="Instant Correlation"
                                description="Link crashes to exact test sessions"
                            />
                            <BenefitCard
                                title="Deep Analysis"
                                description="Full stack traces and memory dumps"
                            />
                            <BenefitCard
                                title="AI Insights"
                                description="Automated root cause detection"
                            />
                        </div>
                    )}
                </div>

                {/* Other Settings Sections */}
                <div className="glass-card rounded-xl p-6">
                    <h2 className="text-xl font-bold mb-4">Test Configuration</h2>
                    <div className="space-y-4">
                        <SettingRow label="Parallel Execution" value="Enabled" />
                        <SettingRow label="Max Concurrent Tests" value="50" />
                        <SettingRow label="Timeout Duration" value="5 minutes" />
                        <SettingRow label="Retry Failed Tests" value="3 attempts" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatusItem = ({ icon, label, value }) => (
    <div className="flex items-start gap-2">
        <div className="mt-0.5">{icon}</div>
        <div>
            <div className="text-xs text-gray-400">{label}</div>
            <div className="text-sm font-medium">{value}</div>
        </div>
    </div>
);

const BenefitCard = ({ title, description }) => (
    <div className="p-4 rounded-lg bg-surface border border-border">
        <h3 className="font-bold text-sm mb-1">{title}</h3>
        <p className="text-xs text-gray-400">{description}</p>
    </div>
);

const SettingRow = ({ label, value }) => (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
        <span className="text-sm text-gray-400">{label}</span>
        <span className="text-sm font-medium">{value}</span>
    </div>
);

export default Settings;
