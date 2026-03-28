import React from 'react';
import { Calendar, Clock, TrendingDown } from 'lucide-react';

const BillingToggle = ({ cycle, onChange }) => {
    return (
        <div className="flex flex-col items-center gap-8">
            <div className="flex items-center justify-center gap-6">
                <button
                    onClick={() => onChange('monthly')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all duration-300 transform ${
                        cycle === 'monthly'
                            ? 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white shadow-glass-card scale-105'
                            : 'bg-white text-slate-900 border-2 border-slate-200 hover:border-slate-300'
                    }`}
                >
                    <Clock className="w-4 h-4" />
                    <span>Monthly</span>
                </button>

                <div className="text-slate-300 font-bold">or</div>

                <button
                    onClick={() => onChange('yearly')}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all duration-300 transform relative ${
                        cycle === 'yearly'
                            ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-glass-card scale-105'
                            : 'bg-white text-slate-900 border-2 border-slate-200 hover:border-slate-300'
                    }`}
                >
                    <Calendar className="w-4 h-4" />
                    <span>Yearly</span>
                    {cycle === 'yearly' && (
                        <div className="absolute -top-3 -right-3 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-xs font-black shadow-lg animate-bounce">
                            Save 20%
                        </div>
                    )}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-6 w-full max-w-md">
                <div className={`p-4 rounded-2xl transition-all duration-300 ${
                    cycle === 'monthly'
                        ? 'bg-primary-100 border-2 border-primary-300'
                        : 'bg-slate-100 border-2 border-slate-200'
                }`}>
                    <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mb-1">Monthly</p>
                    <p className="text-2xl font-black text-slate-900">Pay Monthly</p>
                    <p className="text-xs text-slate-600 mt-2 font-semibold">Full price each month</p>
                </div>

                <div className={`p-4 rounded-2xl transition-all duration-300 relative ${
                    cycle === 'yearly'
                        ? 'bg-emerald-100 border-2 border-emerald-300'
                        : 'bg-slate-100 border-2 border-slate-200'
                }`}>
                    <div className="flex items-center gap-2 mb-1">
                        <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">Yearly</p>
                        <TrendingDown className="w-4 h-4 text-emerald-600" />
                    </div>
                    <p className="text-2xl font-black text-slate-900">Save 20%</p>
                    <p className="text-xs text-slate-600 mt-2 font-semibold">2 months free!</p>
                </div>
            </div>

            {cycle === 'yearly' && (
                <div className="text-center p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl animate-fade-in-up">
                    <p className="text-sm font-bold text-emerald-900">
                        💚 Get 2 months free when you pay annually
                    </p>
                </div>
            )}
        </div>
    );
};

export default React.memo(BillingToggle);
