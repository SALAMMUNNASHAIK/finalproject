import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === 'success' ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200';
    const textColor = type === 'success' ? 'text-emerald-800' : 'text-rose-800';
    const Icon = type === 'success' ? CheckCircle : XCircle;
    const iconColor = type === 'success' ? 'text-emerald-500' : 'text-rose-500';

    return (
        <div className={`fixed bottom-4 right-4 z-50 flex items-center p-4 rounded-xl border-2 shadow-2xl animate-slide-up ${bgColor} ${textColor}`} role="alert">
            <Icon className={`w-5 h-5 mr-3 ${iconColor}`} />
            <span className="font-medium mr-8">{message}</span>
            <button
                onClick={onClose}
                className="p-1 hover:bg-black/5 rounded-lg transition-colors"
                aria-label="Close notification"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
};

export default React.memo(Toast);
