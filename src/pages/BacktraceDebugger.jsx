import React, { useState } from 'react';
import { Bug, ArrowLeft, Sparkles, CheckCircle, AlertTriangle, Code, FileText } from 'lucide-react';
import { useIntegration } from '../context/IntegrationContext';
import UpgradeModal from '../components/UpgradeModal';

const BacktraceDebugger = ({ onBack, crashData }) => {
    const { userTier } = useIntegration();
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);

    const handleAIAnalysis = () => {
        if (userTier === 'free') {
            setShowUpgradeModal(true);
        } else {
            // Show AI analysis (would be implemented in real app)
            alert('AI Analysis would appear here for Enterprise users');
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-gray-400 hover:text-foreground mb-4 transition-colors"
                    >
                        <ArrowLeft size={16} />
                        <span className="text-sm">Back to Dashboard</span>
                    </button>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-error/10 border border-error/20 flex items-center justify-center">
                                <Bug className="text-error" size={24} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">Backtrace Debugger</h1>
                                <p className="text-sm text-gray-400">
                                    Crash ID: <span className="font-mono text-error">#88231</span> •
                                    Session ID: <span className="font-mono text-primary"> #SL-992</span>
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button className="px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-all text-sm font-medium">
                                Export Report
                            </button>
                            <button
                                onClick={handleAIAnalysis}
                                className="px-4 py-2 rounded-lg bg-primary hover:bg-success text-background font-bold transition-all text-sm flex items-center gap-2"
                            >
                                <Sparkles size={16} />
                                AI Root Cause Analysis
                                {userTier === 'free' && (
                                    <span className="px-2 py-0.5 rounded-full bg-background/20 text-xs">PRO</span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Crash Summary */}
                        <div className="glass-card rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <AlertTriangle className="text-error" size={20} />
                                Crash Summary
                            </h2>
                            <div className="space-y-3">
                                <InfoRow label="Exception Type" value="NullPointerException" />
                                <InfoRow label="Occurred At" value="2025-11-26 12:45:33 UTC" />
                                <InfoRow label="Test Name" value="User Login Flow" />
                                <InfoRow label="Environment" value="Safari 17 / macOS Sonoma" />
                                <InfoRow label="Build Version" value="v2.4.1-beta" />
                            </div>
                        </div>

                        {/* Stack Trace */}
                        <div className="glass-card rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Code className="text-info" size={20} />
                                    Stack Trace
                                </h2>
                                <button className="text-xs px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-colors">
                                    Copy Trace
                                </button>
                            </div>
                            <div className="bg-background border border-border rounded-lg p-4 font-mono text-xs overflow-x-auto">
                                <div className="space-y-1">
                                    <div className="text-error font-bold">NullPointerException: Cannot read property 'id' of null</div>
                                    <div className="text-gray-500">    at line 42</div>
                                    <div className="text-gray-400 hover:bg-error/10 px-2 py-1 rounded cursor-pointer transition-colors">
                                        at AuthService.validateUser (AuthService.js:42:15)
                                    </div>
                                    <div className="text-gray-500 hover:bg-surface-hover px-2 py-1 rounded cursor-pointer transition-colors">
                                        at LoginController.handleSubmit (LoginController.js:105:22)
                                    </div>
                                    <div className="text-gray-500 hover:bg-surface-hover px-2 py-1 rounded cursor-pointer transition-colors">
                                        at HTMLFormElement.&lt;anonymous&gt; (login.js:28:9)
                                    </div>
                                    <div className="text-gray-600">    ... 8 more lines</div>
                                </div>
                            </div>
                        </div>

                        {/* Solution Summary */}
                        <div className="glass-card rounded-xl p-6 border-l-4 border-l-success">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <CheckCircle className="text-success" size={20} />
                                Solution Summary
                            </h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-bold text-sm mb-2">Root Cause</h3>
                                    <p className="text-sm text-gray-400">
                                        The <code className="bg-background px-2 py-0.5 rounded text-error font-mono text-xs">user</code> object
                                        is null when <code className="bg-background px-2 py-0.5 rounded text-primary font-mono text-xs">validateUser()</code> is
                                        called. This occurs when the session has expired but the form is still submitted.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm mb-2">Recommended Fix</h3>
                                    <div className="bg-background border border-border rounded-lg p-3">
                                        <div className="text-xs font-mono space-y-1">
                                            <div className="text-gray-500">// Add null check before validation</div>
                                            <div className="text-success">+ if (!user || !user.id) {'{'}</div>
                                            <div className="text-success">+   throw new SessionExpiredError();</div>
                                            <div className="text-success">+ {'}'}</div>
                                            <div className="text-gray-400 mt-2">  return user.id === credentials.id;</div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm mb-2">Impact</h3>
                                    <p className="text-sm text-gray-400">
                                        This crash affects <span className="text-error font-bold">12.3%</span> of login attempts
                                        and has occurred <span className="text-error font-bold">89 times</span> in the last 24 hours.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Session Context */}
                        <div className="glass-card rounded-xl p-6">
                            <h3 className="font-bold mb-4">Session Context</h3>
                            <div className="space-y-3 text-sm">
                                <ContextItem label="User Agent" value="Safari/17.0" />
                                <ContextItem label="Screen Size" value="1920x1080" />
                                <ContextItem label="Network" value="WiFi" />
                                <ContextItem label="Duration" value="2m 34s" />
                            </div>
                        </div>

                        {/* Related Crashes */}
                        <div className="glass-card rounded-xl p-6">
                            <h3 className="font-bold mb-4">Related Crashes</h3>
                            <div className="space-y-3">
                                <RelatedCrash id="#88230" count="15 occurrences" />
                                <RelatedCrash id="#88145" count="8 occurrences" />
                                <RelatedCrash id="#87992" count="5 occurrences" />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="glass-card rounded-xl p-6">
                            <h3 className="font-bold mb-4">Quick Actions</h3>
                            <div className="space-y-2">
                                <ActionButton icon={<FileText size={16} />} label="Create Jira Ticket" />
                                <ActionButton icon={<Code size={16} />} label="View Source Code" />
                                <ActionButton icon={<Bug size={16} />} label="Similar Issues" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <UpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
        </div>
    );
};

const InfoRow = ({ label, value }) => (
    <div className="flex justify-between items-center py-2 border-b border-border last:border-0">
        <span className="text-sm text-gray-400">{label}</span>
        <span className="text-sm font-medium font-mono">{value}</span>
    </div>
);

const ContextItem = ({ label, value }) => (
    <div>
        <div className="text-xs text-gray-500">{label}</div>
        <div className="font-medium">{value}</div>
    </div>
);

const RelatedCrash = ({ id, count }) => (
    <button className="w-full p-3 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-all text-left">
        <div className="font-mono text-sm text-error">{id}</div>
        <div className="text-xs text-gray-400">{count}</div>
    </button>
);

const ActionButton = ({ icon, label }) => (
    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-all text-sm">
        {icon}
        {label}
    </button>
);

export default BacktraceDebugger;
