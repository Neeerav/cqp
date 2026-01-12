import React, { createContext, useContext, useState } from 'react';

const IntegrationContext = createContext();

export const IntegrationProvider = ({ children }) => {
    const [backtraceEnabled, setBacktraceEnabled] = useState(false);
    const [userTier, setUserTier] = useState('free'); // 'free' or 'enterprise'
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');

    const toggleBacktrace = (enabled) => {
        setBacktraceEnabled(enabled);
        if (enabled) {
            displayToast('Backtrace Project Provisioned! 🎉');
        }
    };

    const displayToast = (message) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const upgradeTier = () => {
        setUserTier('enterprise');
        displayToast('Upgraded to Enterprise! 🚀');
    };

    return (
        <IntegrationContext.Provider
            value={{
                backtraceEnabled,
                toggleBacktrace,
                userTier,
                upgradeTier,
                showToast,
                toastMessage,
                displayToast,
            }}
        >
            {children}
        </IntegrationContext.Provider>
    );
};

export const useIntegration = () => {
    const context = useContext(IntegrationContext);
    if (!context) {
        throw new Error('useIntegration must be used within IntegrationProvider');
    }
    return context;
};
