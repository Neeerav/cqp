import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown, XCircle, Loader, ChevronDown, ChevronUp, Bug, Sparkles, ExternalLink } from 'lucide-react';
import { useIntegration } from '../context/IntegrationContext';
import AgentView from '../components/AgentView';

const Dashboard = ({ onNavigate }) => {
    const [selectedError, setSelectedError] = useState(null);
    const [expandedTest, setExpandedTest] = useState(null);
    const { backtraceEnabled } = useIntegration();

    const handleDeepDive = () => {
        if (onNavigate) {
            onNavigate('debugger');
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                            <p className="text-gray-400">Real-time overview of your testing pipeline</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-all text-sm font-medium">
                                Last 24 Hours
                            </button>
                            <button className="px-4 py-2 rounded-lg bg-primary hover:bg-success text-background transition-all text-sm font-bold">
                                Run Tests
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <MetricCard
                        icon={<CheckCircle className="text-success" />}
                        label="Pass Rate"
                        value="98.5%"
                        trend="+2.3%"
                        trendUp={true}
                    />
                    <MetricCard
                        icon={<XCircle className="text-error" />}
                        label="Failed Tests"
                        value="12"
                        trend="-5"
                        trendUp={true}
                    />
                    <MetricCard
                        icon={<Clock className="text-info" />}
                        label="Avg Duration"
                        value="2m 34s"
                        trend="-12s"
                        trendUp={true}
                    />
                    <MetricCard
                        icon={<Activity className="text-warning" />}
                        label="Active Tests"
                        value="3"
                        trend="Running"
                        isLive={true}
                    />
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Test Execution Chart */}
                    <div className="lg:col-span-2 glass-card rounded-xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Activity className="text-primary" size={20} />
                                    Test Execution
                                </h2>
                                <p className="text-sm text-gray-400 mt-1">Tests run over the last 24 hours</p>
                            </div>
                            <select className="bg-surface border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary">
                                <option>Last 24 Hours</option>
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                            </select>
                        </div>

                        <div className="h-64 flex items-end justify-between gap-1.5 px-2">
                            {[
                                { pass: 65, fail: 5 },
                                { pass: 40, fail: 8 },
                                { pass: 75, fail: 3 },
                                { pass: 55, fail: 6 },
                                { pass: 80, fail: 2 },
                                { pass: 95, fail: 1 },
                                { pass: 85, fail: 4 },
                                { pass: 70, fail: 7 },
                                { pass: 60, fail: 5 },
                                { pass: 90, fail: 2 },
                                { pass: 85, fail: 3 },
                                { pass: 95, fail: 1 },
                            ].map((data, i) => (
                                <div key={i} className="flex-1 flex flex-col justify-end gap-0.5 group cursor-pointer min-w-[8px]">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${data.pass}%` }}
                                        transition={{ delay: i * 0.05, duration: 0.5 }}
                                        className="w-full bg-success hover:bg-success/90 rounded-t-sm relative transition-colors min-h-[4px]"
                                        style={{ minHeight: '4px' }}
                                    >
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-12 left-1/2 -translate-x-1/2 bg-surface border border-border px-3 py-2 rounded-lg text-xs whitespace-nowrap z-10 shadow-lg">
                                            <div className="text-success font-bold">{data.pass} Passed</div>
                                            <div className="text-error font-bold">{data.fail} Failed</div>
                                        </div>
                                    </motion.div>
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${data.fail * 2}%` }}
                                        transition={{ delay: i * 0.05 + 0.1, duration: 0.5 }}
                                        className="w-full bg-error hover:bg-error/90 rounded-b-sm transition-colors min-h-[2px]"
                                        style={{ minHeight: '2px' }}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 text-xs text-gray-500 px-2">
                            <span>00:00</span>
                            <span>06:00</span>
                            <span>12:00</span>
                            <span>18:00</span>
                            <span>Now</span>
                        </div>
                    </div>

                    {/* Top Errors */}
                    <div className="glass-card rounded-xl p-6">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <AlertTriangle className="text-error" size={20} />
                                Top Errors
                            </h2>
                            <p className="text-sm text-gray-400 mt-1">Most frequent failures</p>
                        </div>

                        <div className="space-y-3">
                            <ErrorItem
                                title="NullReferenceException"
                                location="PaymentService.cs:42"
                                count={145}
                                trend="up"
                                onClick={() => setSelectedError({ title: "NullReferenceException" })}
                            />
                            <ErrorItem
                                title="TimeoutError"
                                location="Database.js:128"
                                count={89}
                                trend="down"
                                onClick={() => setSelectedError({ title: "TimeoutError" })}
                            />
                            <ErrorItem
                                title="RenderFlex Overflow"
                                location="ProductCard.dart:85"
                                count={56}
                                trend="stable"
                                onClick={() => setSelectedError({ title: "RenderFlex Overflow" })}
                            />
                            <ErrorItem
                                title="API 500 Error"
                                location="Checkout.tsx:204"
                                count={32}
                                trend="up"
                                onClick={() => setSelectedError({ title: "API 500 Error" })}
                            />
                        </div>

                        <button className="w-full mt-6 py-2.5 rounded-lg bg-surface hover:bg-surface-hover border border-border text-sm font-medium transition-colors">
                            View All Errors
                        </button>
                    </div>
                </div>

                {/* Recent Test Runs with Expandable Details */}
                <div className="glass-card rounded-xl p-6">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold">Recent Test Runs</h2>
                        <p className="text-sm text-gray-400 mt-1">Latest test executions across all environments</p>
                    </div>
                    <div className="space-y-2">
                        <TestRunRow
                            id="test-1"
                            status="pass"
                            name="Checkout Flow"
                            env="Chrome 120 / Win 11"
                            duration="45s"
                            time="2m ago"
                            expanded={expandedTest === 'test-1'}
                            onToggle={() => setExpandedTest(expandedTest === 'test-1' ? null : 'test-1')}
                            backtraceEnabled={backtraceEnabled}
                            onDeepDive={handleDeepDive}
                        />
                        <TestRunRow
                            id="test-2"
                            status="fail"
                            name="User Login"
                            env="Safari 17 / macOS"
                            duration="12s"
                            time="5m ago"
                            expanded={expandedTest === 'test-2'}
                            onToggle={() => setExpandedTest(expandedTest === 'test-2' ? null : 'test-2')}
                            backtraceEnabled={backtraceEnabled}
                            onDeepDive={handleDeepDive}
                        />
                        <TestRunRow
                            id="test-3"
                            status="pass"
                            name="Add to Cart"
                            env="Firefox 121 / Linux"
                            duration="28s"
                            time="12m ago"
                            expanded={expandedTest === 'test-3'}
                            onToggle={() => setExpandedTest(expandedTest === 'test-3' ? null : 'test-3')}
                            backtraceEnabled={backtraceEnabled}
                            onDeepDive={handleDeepDive}
                        />
                        <TestRunRow
                            id="test-4"
                            status="running"
                            name="Search Product"
                            env="Edge 120 / Win 10"
                            duration="8s"
                            time="Just now"
                            expanded={expandedTest === 'test-4'}
                            onToggle={() => setExpandedTest(expandedTest === 'test-4' ? null : 'test-4')}
                            backtraceEnabled={backtraceEnabled}
                            onDeepDive={handleDeepDive}
                        />
                    </div>
                </div>
            </div>

            <AgentView
                isOpen={!!selectedError}
                onClose={() => setSelectedError(null)}
                error={selectedError}
            />
        </div>
    );
};

const MetricCard = ({ icon, label, value, trend, trendUp, isLive }) => (
    <div className="glass-card p-6 rounded-xl">
        <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center">
                {React.cloneElement(icon, { size: 20, strokeWidth: 2 })}
            </div>
            {isLive && (
                <span className="flex items-center gap-1.5 text-xs font-medium text-warning">
                    <span className="w-2 h-2 rounded-full bg-warning animate-pulse"></span>
                    Live
                </span>
            )}
        </div>
        <div className="text-sm text-gray-400 mb-1">{label}</div>
        <div className="flex items-end justify-between">
            <div className="text-2xl font-bold">{value}</div>
            {trend && !isLive && (
                <div className={`flex items-center gap-1 text-xs font-medium ${trendUp ? 'text-success' : 'text-error'}`}>
                    {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {trend}
                </div>
            )}
            {isLive && (
                <div className="text-xs text-gray-400">{trend}</div>
            )}
        </div>
    </div>
);

const ErrorItem = ({ title, location, count, trend, onClick }) => {
    const trendIcons = {
        up: <TrendingUp size={14} className="text-error" />,
        down: <TrendingDown size={14} className="text-success" />,
        stable: <span className="text-gray-500">—</span>,
    };

    return (
        <div
            onClick={onClick}
            className="flex items-center justify-between p-3 rounded-lg bg-surface hover:bg-surface-hover border border-border hover:border-primary/50 cursor-pointer transition-all group"
        >
            <div className="flex-1 min-w-0">
                <div className="font-medium text-sm group-hover:text-primary transition-colors truncate">{title}</div>
                <div className="text-xs text-gray-500 truncate">{location}</div>
            </div>
            <div className="flex items-center gap-3 ml-4">
                <div className="text-right">
                    <div className="font-bold text-sm">{count}</div>
                    <div className="flex items-center gap-1 text-xs">
                        {trendIcons[trend]}
                    </div>
                </div>
            </div>
        </div>
    );
};

const TestRunRow = ({ id, status, name, env, duration, time, expanded, onToggle, backtraceEnabled, onDeepDive }) => {
    const statusConfig = {
        pass: {
            icon: <CheckCircle size={16} className="text-success" />,
            bg: 'bg-success/10',
            text: 'text-success',
            label: 'Passed',
        },
        fail: {
            icon: <XCircle size={16} className="text-error" />,
            bg: 'bg-error/10',
            text: 'text-error',
            label: 'Failed',
        },
        running: {
            icon: <Loader size={16} className="text-info animate-spin" />,
            bg: 'bg-info/10',
            text: 'text-info',
            label: 'Running',
        },
    };

    const config = statusConfig[status];

    return (
        <div className="border border-border rounded-lg overflow-hidden bg-surface/50">
            <div
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-hover transition-colors"
                onClick={onToggle}
            >
                <div className="flex items-center gap-4 flex-1">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${config.bg}`}>
                        {config.icon}
                        <span className={`text-xs font-medium ${config.text}`}>{config.label}</span>
                    </div>
                    <div className="flex-1">
                        <div className="font-medium text-sm">{name}</div>
                        <div className="text-xs text-gray-400">{env}</div>
                    </div>
                    <div className="text-xs text-gray-400 font-mono">{duration}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1.5">
                        <Clock size={12} /> {time}
                    </div>
                </div>
                <button className="p-2 hover:bg-surface rounded-lg transition-colors">
                    {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
            </div>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-border overflow-hidden"
                    >
                        <div className="p-4 bg-background/50 space-y-4">
                            {/* Test Details */}
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-400">Session ID:</span>
                                    <span className="ml-2 font-mono text-primary">#SL-992</span>
                                </div>
                                <div>
                                    <span className="text-gray-400">Build:</span>
                                    <span className="ml-2 font-mono">v2.4.1-beta</span>
                                </div>
                            </div>

                            {/* Conditional Backtrace Integration */}
                            {status === 'fail' && (
                                <>
                                    {backtraceEnabled ? (
                                        <div className="p-4 rounded-lg bg-error/5 border border-error/20">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-error/10 flex items-center justify-center flex-shrink-0">
                                                    <Bug className="text-error" size={20} />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <h3 className="font-bold text-sm">Backtrace Integration</h3>
                                                        <span className="px-2 py-0.5 rounded-full bg-error/20 text-error text-xs font-bold">
                                                            CRASH DETECTED
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-400 mb-3">
                                                        Crash dump automatically captured and analyzed. Full stack trace and memory snapshot available.
                                                    </p>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                onDeepDive();
                                                            }}
                                                            className="px-4 py-2 rounded-lg bg-error hover:bg-error/90 text-white font-bold text-sm flex items-center gap-2 transition-all"
                                                        >
                                                            <Bug size={16} />
                                                            Deep Dive: View Root Cause
                                                        </button>
                                                        <button className="px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-border text-sm font-medium transition-all">
                                                            View Crash Dump
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-4 rounded-lg bg-warning/5 border border-warning/20">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center flex-shrink-0">
                                                    <Sparkles className="text-warning" size={20} />
                                                </div>
                                                <div className="flex-1">
                                                    <h3 className="font-bold text-sm mb-2">Root Cause Unknown?</h3>
                                                    <p className="text-sm text-gray-400 mb-3">
                                                        Enable Backtrace to automatically capture crash dumps, analyze stack traces,
                                                        and get AI-powered root cause detection for faster debugging.
                                                    </p>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (onDeepDive) onDeepDive('settings');
                                                        }}
                                                        className="px-4 py-2 rounded-lg bg-warning hover:bg-warning/90 text-background font-bold text-sm flex items-center gap-2 transition-all"
                                                    >
                                                        <ExternalLink size={16} />
                                                        Enable Backtrace Integration
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
