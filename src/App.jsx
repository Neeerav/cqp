import React, { useState } from 'react';
import { IntegrationProvider, useIntegration } from './context/IntegrationContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import BacktraceDebugger from './pages/BacktraceDebugger';
import ErrorReporting from './pages/ErrorReporting';
import Toast from './components/Toast';

function AppContent() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentView, setCurrentView] = useState('dashboard');
    const { showToast, toastMessage } = useIntegration();

    const handleNavigate = (view) => {
        setCurrentView(view);
    };

    if (!isLoggedIn) {
        return <LandingPage onGetStarted={() => setIsLoggedIn(true)} />;
    }

    const renderView = () => {
        switch (currentView) {
            case 'dashboard':
                return <Dashboard onNavigate={handleNavigate} />;
            case 'settings':
                return <Settings />;
            case 'debugger':
                return <BacktraceDebugger onBack={() => handleNavigate('dashboard')} />;
            case 'errors':
                return <ErrorReporting />;
            default:
                return (
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <h2 className="text-2xl font-bold mb-2">{currentView}</h2>
                            <p className="text-gray-400">This view is coming soon...</p>
                            <button
                                onClick={() => handleNavigate('dashboard')}
                                className="mt-4 px-4 py-2 rounded-lg bg-primary hover:bg-success text-background font-bold transition-all"
                            >
                                Back to Dashboard
                            </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <>
            <Layout currentView={currentView} onNavigate={handleNavigate}>
                {renderView()}
            </Layout>
            <Toast show={showToast} message={toastMessage} onClose={() => { }} />
        </>
    );
}

function App() {
    return (
        <IntegrationProvider>
            <AppContent />
        </IntegrationProvider>
    );
}

export default App;
