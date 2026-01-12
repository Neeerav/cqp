import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';

const Toast = ({ show, message, onClose }) => {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-surface border border-success/30 rounded-lg px-4 py-3 shadow-lg min-w-[300px]"
                >
                    <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                        <CheckCircle className="text-success" size={18} />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{message}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-surface-hover rounded transition-colors"
                    >
                        <X size={16} className="text-gray-400" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Toast;
