import React from 'react';
import { LayoutDashboard, Activity, Settings, BarChart3, TestTube2, AlertCircle } from 'lucide-react';

const Layout = ({ children, currentView, onNavigate }) => {
    return (
        <div className="min-h-screen flex bg-background text-foreground">
            {/* Sidebar */}
            <aside className="w-64 bg-surface border-r border-border flex flex-col fixed h-full z-20">
                <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                            <TestTube2 className="w-6 h-6 text-background" strokeWidth={2.5} />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-foreground">Sauce Labs</h1>
                            <p className="text-xs text-gray-400">Continuous Testing</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-3 py-6 space-y-1">
                    <NavItem
                        icon={<LayoutDashboard />}
                        label="Dashboard"
                        active={currentView === 'dashboard'}
                        onClick={() => onNavigate && onNavigate('dashboard')}
                    />
                    <NavItem
                        icon={<Activity />}
                        label="Live Tests"
                        badge="3"
                        active={currentView === 'live'}
                        onClick={() => onNavigate && onNavigate('live')}
                    />
                    <NavItem
                        icon={<BarChart3 />}
                        label="Analytics"
                        active={currentView === 'analytics'}
                        onClick={() => onNavigate && onNavigate('analytics')}
                    />
                    <NavItem
                        icon={<AlertCircle />}
                        label="Errors"
                        badge="12"
                        badgeType="error"
                        active={currentView === 'errors'}
                        onClick={() => onNavigate && onNavigate('errors')}
                    />
                    <NavItem
                        icon={<Settings />}
                        label="Settings"
                        active={currentView === 'settings'}
                        onClick={() => onNavigate && onNavigate('settings')}
                    />
                </nav>

                <div className="p-4 border-t border-border bg-surface-hover">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-success flex items-center justify-center font-bold text-sm text-background">
                            JD
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">John Doe</div>
                            <div className="text-xs text-gray-400">john@company.com</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 overflow-auto min-h-screen bg-background">
                {children}
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active, badge, badgeType = 'info', onClick }) => {
    const badgeColors = {
        info: 'bg-info text-background',
        error: 'bg-error text-white',
        warning: 'bg-warning text-background',
        success: 'bg-success text-background',
    };

    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg transition-all font-medium text-sm ${active
                    ? 'bg-primary/10 text-primary border border-primary/20'
                    : 'hover:bg-surface-hover text-gray-400 hover:text-foreground'
                }`}
        >
            <div className="flex items-center gap-3">
                {React.cloneElement(icon, { size: 18, strokeWidth: 2 })}
                <span>{label}</span>
            </div>
            {badge && (
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${badgeColors[badgeType]}`}>
                    {badge}
                </span>
            )}
        </button>
    );
};

export default Layout;
