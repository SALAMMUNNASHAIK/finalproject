import React from 'react';
import { Calendar, CreditCard, ChevronRight, Settings, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/priceCalculator';

const ActiveSubscriptionCard = ({ subscription, onCancel }) => {
    const navigate = useNavigate();
    const { plan, billingCycle, addOns, startDate, priceDetails, id } = subscription;

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <div className="glass-card rounded-3xl overflow-hidden border-slate-200 animate-fade-in-up">
            <div className="bg-primary-600 p-8 text-white relative">
                <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 rounded-full backdrop-blur-xl border border-white/30 flex items-center justify-center animate-float">
                    <Shield className="w-5 h-5 text-primary-200" />
                </div>
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <CreditCard className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center space-x-2 text-primary-100 text-sm font-bold uppercase tracking-widest mb-2">
                        <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                        <span>Current Active Plan</span>
                    </div>
                    <h2 className="text-4xl font-extrabold">{plan.name}</h2>
                    <p className="mt-2 text-primary-100 opacity-90">{plan.description}</p>
                </div>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-1.5" /> Billing Period
                    </p>
                    <p className="text-slate-900 font-bold capitalize">{billingCycle} Billing</p>
                    <p className="text-sm text-slate-500">Since {formatDate(startDate)}</p>
                </div>

                <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                        <CreditCard className="w-4 h-4 mr-1.5" /> Next Invoice
                    </p>
                    <p className="text-slate-900 font-bold">{formatCurrency(priceDetails.totalPrice)}</p>
                    <p className="text-sm text-slate-500">
                        Renews on {(() => {
                            const nextDate = new Date(startDate);
                            nextDate.setMonth(nextDate.getMonth() + (billingCycle === 'yearly' ? 12 : 1));
                            return formatDate(nextDate);
                        })()}
                    </p>
                </div>

                <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                        <Settings className="w-4 h-4 mr-1.5" /> Subscription ID
                    </p>
                    <p className="text-slate-900 font-mono font-bold text-sm">{id}</p>
                    <p className="text-sm text-slate-500">Status: Fast & Reliable</p>
                </div>
            </div>

            {addOns.length > 0 && (
                <div className="px-8 pb-8 pt-0">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Active Add-ons</p>
                    <div className="flex flex-wrap gap-3">
                        {addOns.map(addon => (
                            <span key={addon.id} className="inline-flex items-center px-4 py-2 bg-slate-100 rounded-xl text-sm font-bold text-slate-700">
                                {addon.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <div className="bg-slate-50 px-8 py-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <button 
                    onClick={() => navigate('/plans')}
                    className="flex items-center text-primary-600 font-bold hover:text-primary-700 transition-colors group"
                >
                    <span>Change Plan</span>
                    <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                    onClick={onCancel}
                    className="text-rose-600 font-bold hover:text-rose-700 transition-colors text-sm underline underline-offset-4"
                >
                    Cancel Subscription
                </button>
            </div>
        </div>
    );
};

export default React.memo(ActiveSubscriptionCard);
