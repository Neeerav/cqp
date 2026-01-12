import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    AlertTriangle, Bug, Search, Filter, TrendingDown, TrendingUp, Clock,
    Server, Smartphone, Cpu, Code, Users, MessageSquare, ExternalLink,
    Sparkles, ChevronDown, ChevronUp, FileText, Github, X, Plus,
    BarChart3, Flame, Activity, CheckCircle, XCircle, AlertCircle
} from 'lucide-react';
import { useIntegration } from '../context/IntegrationContext';
import UpgradeModal from '../components/UpgradeModal';

const ErrorReporting = () => {
    const { userTier } = useIntegration();
    const [selectedError, setSelectedError] = useState(null);
    const [activeView, setActiveView] = useState('list'); // list, explore, flamegraph
    const [searchQuery, setSearchQuery] = useState('');
    const [filterSource, setFilterSource] = useState('all');
    const [filterPlatform, setFilterPlatform] = useState('all');
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [expandedThread, setExpandedThread] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');

    // Mock data for errors
    const errors = [
        {
            id: 'ERR-88231',
            fingerprint: 'a3f2c1d4e5b6',
            type: 'NullPointerException',
            message: 'Cannot read property \'id\' of null',
            source: 'Core Dump',
            platform: 'Backend Server',
            host: 'prod-api-01.example.com',
            version: 'v2.4.1-beta',
            occurrences: 145,
            firstSeen: '2025-12-08 14:23:11',
            lastSeen: '2025-12-10 09:15:42',
            status: 'investigating',
            severity: 'critical',
            impactedUsers: 1247,
            mttr: '2h 34m'
        },
        {
            id: 'ERR-88145',
            fingerprint: 'b7e9f2a1c8d3',
            type: 'MemoryLeakError',
            message: 'Heap allocation failed - out of memory',
            source: 'Memory Checker',
            platform: 'Mobile (iOS)',
            host: 'iPhone 15 Pro',
            version: 'v2.4.0',
            occurrences: 89,
            firstSeen: '2025-12-07 08:12:33',
            lastSeen: '2025-12-10 08:45:21',
            status: 'new',
            severity: 'high',
            impactedUsers: 567,
            mttr: '-'
        },
        {
            id: 'ERR-87992',
            fingerprint: 'c4d8a9b2e1f7',
            type: 'AssertionFailure',
            message: 'Expected non-null value in authentication flow',
            source: 'CI/CD Pipeline',
            platform: 'IoT Edge Device',
            host: 'edge-gateway-23',
            version: 'v2.3.8',
            occurrences: 56,
            firstSeen: '2025-12-05 16:45:09',
            lastSeen: '2025-12-09 22:11:15',
            status: 'resolved',
            severity: 'medium',
            impactedUsers: 234,
            mttr: '4h 12m'
        },
        {
            id: 'ERR-87823',
            fingerprint: 'd1f3b5c7e9a2',
            type: 'SegmentationFault',
            message: 'Invalid memory access at 0x00007fff',
            source: 'Static Analysis',
            platform: 'Backend Server',
            host: 'prod-worker-05.example.com',
            version: 'v2.4.1-beta',
            occurrences: 32,
            firstSeen: '2025-12-06 11:23:44',
            lastSeen: '2025-12-10 07:33:18',
            status: 'new',
            severity: 'critical',
            impactedUsers: 892,
            mttr: '-'
        }
    ];

    const handleAIAnalysis = () => {
        if (userTier === 'free') {
            setShowUpgradeModal(true);
        } else {
            // AI analysis would be shown here
            alert('AI Root Cause Analysis activated');
        }
    };

    const handleAddComment = () => {
        if (newComment.trim()) {
            setComments([...comments, {
                id: Date.now(),
                author: 'John Doe',
                text: newComment,
                timestamp: new Date().toISOString()
            }]);
            setNewComment('');
        }
    };

    const filteredErrors = errors.filter(error => {
        const matchesSearch = error.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
            error.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
            error.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSource = filterSource === 'all' || error.source === filterSource;
        const matchesPlatform = filterPlatform === 'all' || error.platform === filterPlatform;
        return matchesSearch && matchesSource && matchesPlatform;
    });

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="px-8 py-6">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-error/10 border border-error/20 flex items-center justify-center">
                                    <AlertTriangle className="text-error" size={24} />
                                </div>
                                Error Reporting
                            </h1>
                            <p className="text-gray-400">Comprehensive error monitoring and debugging across all platforms</p>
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
                                AI Insights
                                {userTier === 'free' && (
                                    <span className="px-2 py-0.5 rounded-full bg-background/20 text-xs">PRO</span>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Metrics Row */}
                    <div className="grid grid-cols-4 gap-4">
                        <MetricCard
                            icon={<AlertTriangle className="text-error" />}
                            label="Total Errors"
                            value="322"
                            trend="-12%"
                            trendUp={false}
                        />
                        <MetricCard
                            icon={<Activity className="text-warning" />}
                            label="Error Rate"
                            value="0.8%"
                            trend="-0.2%"
                            trendUp={false}
                        />
                        <MetricCard
                            icon={<Clock className="text-info" />}
                            label="Avg MTTR"
                            value="3h 24m"
                            trend="-45m"
                            trendUp={false}
                        />
                        <MetricCard
                            icon={<Bug className="text-error" />}
                            label="Active Issues"
                            value="47"
                            trend="+5"
                            trendUp={true}
                        />
                    </div>
                </div>
            </div>

            <div className="p-8">
                {/* Search and Filter Bar */}
                <div className="glass-card rounded-xl p-4 mb-6">
                    <div className="flex gap-4 items-center">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by error type, message, or ID..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
                            />
                        </div>
                        <select
                            value={filterSource}
                            onChange={(e) => setFilterSource(e.target.value)}
                            className="px-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
                        >
                            <option value="all">All Sources</option>
                            <option value="Core Dump">Core Dump</option>
                            <option value="CI/CD Pipeline">CI/CD Pipeline</option>
                            <option value="Static Analysis">Static Analysis</option>
                            <option value="Memory Checker">Memory Checker</option>
                        </select>
                        <select
                            value={filterPlatform}
                            onChange={(e) => setFilterPlatform(e.target.value)}
                            className="px-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
                        >
                            <option value="all">All Platforms</option>
                            <option value="Backend Server">Backend Server</option>
                            <option value="Mobile (iOS)">Mobile (iOS)</option>
                            <option value="Mobile (Android)">Mobile (Android)</option>
                            <option value="IoT Edge Device">IoT Edge Device</option>
                        </select>
                        <div className="flex gap-2 border-l border-border pl-4">
                            <ViewButton
                                icon={<BarChart3 size={16} />}
                                label="List"
                                active={activeView === 'list'}
                                onClick={() => setActiveView('list')}
                            />
                            <ViewButton
                                icon={<Activity size={16} />}
                                label="Explore"
                                active={activeView === 'explore'}
                                onClick={() => setActiveView('explore')}
                            />
                            <ViewButton
                                icon={<Flame size={16} />}
                                label="Flame Graph"
                                active={activeView === 'flamegraph'}
                                onClick={() => setActiveView('flamegraph')}
                            />
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                {activeView === 'list' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Error List */}
                        <div className="lg:col-span-2 space-y-3">
                            {filteredErrors.map(error => (
                                <ErrorCard
                                    key={error.id}
                                    error={error}
                                    isSelected={selectedError?.id === error.id}
                                    onClick={() => setSelectedError(error)}
                                />
                            ))}
                        </div>

                        {/* Error Details Panel */}
                        <div className="space-y-6">
                            {selectedError ? (
                                <ErrorDetailsPanel
                                    error={selectedError}
                                    onClose={() => setSelectedError(null)}
                                    expandedThread={expandedThread}
                                    setExpandedThread={setExpandedThread}
                                    comments={comments}
                                    newComment={newComment}
                                    setNewComment={setNewComment}
                                    onAddComment={handleAddComment}
                                    userTier={userTier}
                                    onAIAnalysis={handleAIAnalysis}
                                />
                            ) : (
                                <div className="glass-card rounded-xl p-8 text-center">
                                    <Bug className="mx-auto text-gray-600 mb-4" size={48} />
                                    <p className="text-gray-400">Select an error to view details</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeView === 'explore' && (
                    <ExploreView errors={errors} />
                )}

                {activeView === 'flamegraph' && (
                    <FlameGraphView />
                )}
            </div>

            <UpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
        </div>
    );
};

// Metric Card Component
const MetricCard = ({ icon, label, value, trend, trendUp }) => (
    <div className="glass-card p-4 rounded-xl">
        <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center">
                {React.cloneElement(icon, { size: 20, strokeWidth: 2 })}
            </div>
        </div>
        <div className="text-sm text-gray-400 mb-1">{label}</div>
        <div className="flex items-end justify-between">
            <div className="text-2xl font-bold">{value}</div>
            {trend && (
                <div className={`flex items-center gap-1 text-xs font-medium ${trendUp ? 'text-error' : 'text-success'}`}>
                    {trendUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {trend}
                </div>
            )}
        </div>
    </div>
);

// View Button Component
const ViewButton = ({ icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${active
                ? 'bg-primary/10 text-primary border border-primary/20'
                : 'bg-surface hover:bg-surface-hover border border-border text-gray-400'
            }`}
    >
        {icon}
        {label}
    </button>
);

// Error Card Component
const ErrorCard = ({ error, isSelected, onClick }) => {
    const severityConfig = {
        critical: { color: 'text-error', bg: 'bg-error/10', border: 'border-error/20' },
        high: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
        medium: { color: 'text-info', bg: 'bg-info/10', border: 'border-info/20' },
        low: { color: 'text-gray-400', bg: 'bg-gray-400/10', border: 'border-gray-400/20' }
    };

    const statusConfig = {
        new: { icon: <AlertCircle size={14} />, color: 'text-error', label: 'New' },
        investigating: { icon: <Activity size={14} />, color: 'text-warning', label: 'Investigating' },
        resolved: { icon: <CheckCircle size={14} />, color: 'text-success', label: 'Resolved' }
    };

    const severity = severityConfig[error.severity];
    const status = statusConfig[error.status];

    return (
        <div
            onClick={onClick}
            className={`glass-card rounded-xl p-5 cursor-pointer transition-all ${isSelected ? 'border-primary shadow-lg shadow-primary/10' : 'hover:border-primary/50'
                }`}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${severity.bg} border ${severity.border} flex items-center justify-center`}>
                        <Bug className={severity.color} size={20} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-sm text-primary">{error.id}</span>
                            <span className={`flex items-center gap-1 text-xs font-medium ${status.color}`}>
                                {status.icon}
                                {status.label}
                            </span>
                        </div>
                        <h3 className="font-bold text-sm">{error.type}</h3>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-2xl font-bold">{error.occurrences}</div>
                    <div className="text-xs text-gray-400">occurrences</div>
                </div>
            </div>

            <p className="text-sm text-gray-400 mb-3 line-clamp-2">{error.message}</p>

            <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                    <Server size={14} className="text-gray-500" />
                    <span className="text-gray-400">{error.source}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Cpu size={14} className="text-gray-500" />
                    <span className="text-gray-400">{error.platform}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Users size={14} className="text-gray-500" />
                    <span className="text-gray-400">{error.impactedUsers} users</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock size={14} className="text-gray-500" />
                    <span className="text-gray-400">MTTR: {error.mttr}</span>
                </div>
            </div>
        </div>
    );
};

// Error Details Panel Component
const ErrorDetailsPanel = ({ error, onClose, expandedThread, setExpandedThread, comments, newComment, setNewComment, onAddComment, userTier, onAIAnalysis }) => {
    const threads = [
        { id: 1, name: 'Main Thread', state: 'Crashed', frames: 12 },
        { id: 2, name: 'Worker Thread #1', state: 'Running', frames: 8 },
        { id: 3, name: 'Network Thread', state: 'Waiting', frames: 5 }
    ];

    const stackTrace = [
        { line: 42, file: 'AuthService.js', function: 'validateUser', isFaulting: true, locals: { user: 'null', credentials: '{id: 1234}' } },
        { line: 105, file: 'LoginController.js', function: 'handleSubmit', isFaulting: false },
        { line: 28, file: 'login.js', function: 'anonymous', isFaulting: false }
    ];

    return (
        <div className="glass-card rounded-xl overflow-hidden sticky top-24">
            {/* Header */}
            <div className="p-4 border-b border-border bg-surface-hover flex items-center justify-between">
                <h3 className="font-bold">Error Details</h3>
                <button onClick={onClose} className="p-1 hover:bg-surface rounded transition-colors">
                    <X size={18} />
                </button>
            </div>

            <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                {/* Metadata Section */}
                <div className="p-4 border-b border-border">
                    <h4 className="font-bold text-sm mb-3">Contextual Metadata</h4>
                    <div className="space-y-2 text-xs">
                        <MetadataRow label="Application" value={error.type} />
                        <MetadataRow label="Host" value={error.host} />
                        <MetadataRow label="Version" value={error.version} />
                        <MetadataRow label="Fingerprint" value={error.fingerprint} />
                        <MetadataRow label="First Seen" value={error.firstSeen} />
                        <MetadataRow label="Last Seen" value={error.lastSeen} />
                    </div>
                </div>

                {/* AI Analysis Section */}
                <div className="p-4 border-b border-border">
                    <button
                        onClick={onAIAnalysis}
                        className="w-full flex items-center justify-between p-3 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 transition-all"
                    >
                        <div className="flex items-center gap-2">
                            <Sparkles className="text-primary" size={16} />
                            <span className="font-bold text-sm">AI Root Cause Analysis</span>
                        </div>
                        {userTier === 'free' && (
                            <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold">PRO</span>
                        )}
                    </button>
                </div>

                {/* Thread List */}
                <div className="p-4 border-b border-border">
                    <h4 className="font-bold text-sm mb-3">Threads</h4>
                    <div className="space-y-2">
                        {threads.map(thread => (
                            <ThreadItem
                                key={thread.id}
                                thread={thread}
                                expanded={expandedThread === thread.id}
                                onToggle={() => setExpandedThread(expandedThread === thread.id ? null : thread.id)}
                            />
                        ))}
                    </div>
                </div>

                {/* Stack Trace */}
                <div className="p-4 border-b border-border">
                    <h4 className="font-bold text-sm mb-3">Symbolicated Call Stack</h4>
                    <div className="bg-background border border-border rounded-lg p-3 font-mono text-xs space-y-2">
                        {stackTrace.map((frame, idx) => (
                            <StackFrame key={idx} frame={frame} />
                        ))}
                    </div>
                </div>

                {/* Comments Section */}
                <div className="p-4 border-b border-border">
                    <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                        <MessageSquare size={16} />
                        Comments ({comments.length})
                    </h4>
                    <div className="space-y-3 mb-3">
                        {comments.map(comment => (
                            <div key={comment.id} className="bg-surface p-3 rounded-lg">
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-background">
                                        JD
                                    </div>
                                    <span className="font-bold text-xs">{comment.author}</span>
                                    <span className="text-xs text-gray-500">
                                        {new Date(comment.timestamp).toLocaleTimeString()}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-300">{comment.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Add a comment..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && onAddComment()}
                            className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
                        />
                        <button
                            onClick={onAddComment}
                            className="px-4 py-2 rounded-lg bg-primary hover:bg-success text-background font-bold text-sm transition-all"
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="p-4">
                    <h4 className="font-bold text-sm mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                        <ActionButton icon={<FileText size={16} />} label="Create Jira Ticket" />
                        <ActionButton icon={<Github size={16} />} label="Link GitHub Issue" />
                        <ActionButton icon={<Code size={16} />} label="View Source Code" />
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper Components
const MetadataRow = ({ label, value }) => (
    <div className="flex justify-between items-center">
        <span className="text-gray-400">{label}:</span>
        <span className="font-mono text-foreground">{value}</span>
    </div>
);

const ThreadItem = ({ thread, expanded, onToggle }) => (
    <div className="bg-surface rounded-lg overflow-hidden">
        <button
            onClick={onToggle}
            className="w-full flex items-center justify-between p-3 hover:bg-surface-hover transition-colors"
        >
            <div className="flex items-center gap-2">
                <Activity size={14} className="text-primary" />
                <span className="font-medium text-sm">{thread.name}</span>
                <span className="text-xs text-gray-400">({thread.frames} frames)</span>
            </div>
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        <AnimatePresence>
            {expanded && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-border p-3 bg-background/50"
                >
                    <div className="text-xs space-y-1">
                        <div className="flex justify-between">
                            <span className="text-gray-400">State:</span>
                            <span className="font-medium">{thread.state}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-400">Frames:</span>
                            <span className="font-medium">{thread.frames}</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

const StackFrame = ({ frame }) => (
    <div className={`p-2 rounded ${frame.isFaulting ? 'bg-error/10 border border-error/20' : 'hover:bg-surface-hover'}`}>
        <div className="flex items-start gap-2">
            {frame.isFaulting && <AlertTriangle size={14} className="text-error mt-0.5" />}
            <div className="flex-1">
                <div className="text-gray-300">
                    at <span className="text-primary">{frame.function}</span>
                    <span className="text-gray-500"> ({frame.file}:{frame.line})</span>
                </div>
                {frame.isFaulting && frame.locals && (
                    <div className="mt-1 text-gray-400 text-xs">
                        Locals: {Object.entries(frame.locals).map(([key, val]) => `${key}=${val}`).join(', ')}
                    </div>
                )}
            </div>
        </div>
    </div>
);

const ActionButton = ({ icon, label }) => (
    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-surface hover:bg-surface-hover border border-border transition-all text-sm">
        {icon}
        {label}
    </button>
);

// Explore View Component
const ExploreView = ({ errors }) => {
    const [groupBy, setGroupBy] = useState('platform');

    const groupedData = errors.reduce((acc, error) => {
        const key = error[groupBy] || 'Unknown';
        if (!acc[key]) {
            acc[key] = { count: 0, uniqueFingerprints: new Set(), errors: [] };
        }
        acc[key].count += error.occurrences;
        acc[key].uniqueFingerprints.add(error.fingerprint);
        acc[key].errors.push(error);
        return acc;
    }, {});

    return (
        <div className="space-y-6">
            <div className="glass-card rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold">Explore View</h2>
                    <select
                        value={groupBy}
                        onChange={(e) => setGroupBy(e.target.value)}
                        className="px-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
                    >
                        <option value="platform">Group by Platform</option>
                        <option value="host">Group by Host</option>
                        <option value="version">Group by Version</option>
                        <option value="source">Group by Source</option>
                        <option value="severity">Group by Severity</option>
                    </select>
                </div>

                <div className="space-y-4">
                    {Object.entries(groupedData).map(([key, data]) => (
                        <div key={key} className="bg-surface rounded-xl p-5 border border-border">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-lg">{key}</h3>
                                <div className="flex gap-6 text-sm">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-error">{data.count}</div>
                                        <div className="text-xs text-gray-400">Total Occurrences</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-warning">{data.uniqueFingerprints.size}</div>
                                        <div className="text-xs text-gray-400">Unique Issues</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-info">{data.errors.length}</div>
                                        <div className="text-xs text-gray-400">Error Types</div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {data.errors.slice(0, 4).map(error => (
                                    <div key={error.id} className="bg-background p-3 rounded-lg">
                                        <div className="font-mono text-xs text-primary mb-1">{error.id}</div>
                                        <div className="text-xs text-gray-400 truncate">{error.type}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Flame Graph View Component
const FlameGraphView = () => {
    const flameData = [
        { name: 'main()', width: 100, color: 'bg-primary/20', level: 0, faults: 145 },
        { name: 'processRequest()', width: 80, color: 'bg-warning/20', level: 1, faults: 89 },
        { name: 'validateUser()', width: 40, color: 'bg-error/30', level: 2, faults: 145 },
        { name: 'checkAuth()', width: 30, color: 'bg-info/20', level: 2, faults: 32 },
        { name: 'handleResponse()', width: 20, color: 'bg-success/20', level: 1, faults: 12 }
    ];

    return (
        <div className="glass-card rounded-xl p-6">
            <div className="mb-6">
                <h2 className="text-xl font-bold mb-2">Flame Graph - Code Path Instability</h2>
                <p className="text-sm text-gray-400">Visualize which functions are involved in faults and crashes</p>
            </div>

            <div className="bg-background border border-border rounded-xl p-6 min-h-[400px]">
                <div className="space-y-1">
                    {flameData.map((item, idx) => (
                        <div
                            key={idx}
                            className="flex items-center gap-2"
                            style={{ paddingLeft: `${item.level * 40}px` }}
                        >
                            <div
                                className={`${item.color} border border-border rounded px-3 py-2 cursor-pointer hover:opacity-80 transition-all`}
                                style={{ width: `${item.width}%` }}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-sm">{item.name}</span>
                                    <span className="text-xs text-error font-bold">{item.faults} faults</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-error/30 border border-border rounded"></div>
                    <span className="text-gray-400">High Fault Rate (&gt;100)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-warning/20 border border-border rounded"></div>
                    <span className="text-gray-400">Medium Fault Rate (50-100)</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-info/20 border border-border rounded"></div>
                    <span className="text-gray-400">Low Fault Rate (&lt;50)</span>
                </div>
            </div>
        </div>
    );
};

export default ErrorReporting;
