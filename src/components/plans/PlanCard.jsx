import React from 'react';
import { useNavigate } from 'react-router-dom';
import FeatureList from './FeatureList';
import { useSubscription } from '../../context/SubscriptionContext';
import { ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../utils/priceCalculator';

const PlanCard = ({ plan }) => {
    const navigate = useNavigate();
    const { billingCycle, setSelectedPlanID } = useSubscription();

    const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
    const period = billingCycle === 'yearly' ? '/year' : '/month';
    const yearlyPrice = plan.yearlyPrice;
    const monthlyPrice = plan.monthlyPrice;
    const monthlyCost = `${formatCurrency((monthlyPrice * 12).toFixed(0))}/year`;
    const displayPrice = formatCurrency(price);

    const handleSelect = () => {
        setSelectedPlanID(plan.id);
        navigate(`/plans/${plan.id}`);
    };

    const planIcons = {
        basic: '🚀',
        pro: '⚡',
        enterprise: '👑'
    };

    return (
        <div
            className={`glass-card relative flex flex-col p-8 rounded-[32px] transition-all duration-500 hover:-translate-y-4 group h-full backdrop-blur-xl border border-white/40 animate-fade-in-up ${plan.popular 
                    ? 'ring-2 ring-primary-500 shadow-glass-card z-10 scale-100 md:scale-105' 
                    : 'hover:border-primary-200 hover:shadow-glass-card'
                }`}
        >
            <div className="absolute top-3 right-3 w-14 h-14 bg-white/80 rounded-full border-2 border-primary-200 flex items-center justify-center text-xl animate-float">
                {planIcons[plan.id]}
            </div>
            {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary-600 to-indigo-600 text-white text-[10px] font-black tracking-[0.2em] px-6 py-2 rounded-full shadow-lg uppercase z-50 animate-bounce">
                    Most Popular
                </div>
            )}

            <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{planIcons[plan.id]}</span>
                    {plan.popular && (
                        <div className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-[10px] font-black uppercase tracking-wider">
                            Best Value
                        </div>
                    )}
                </div>
                
                <h3 className="text-xl font-black text-slate-950 group-hover:text-primary-600 transition-colors uppercase tracking-tight mb-2">
                    {plan.name}
                </h3>
                <p className="text-slate-500 text-xs font-semibold leading-relaxed h-10 overflow-hidden">
                    {plan.description}
                </p>
            </div>
            
            <div className="mb-8 p-6 bg-gradient-to-br from-slate-50/50 to-slate-100/50 rounded-2xl border border-slate-200/50">
                <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-3xl md:text-4xl font-black text-slate-950">{displayPrice}</span>
                    <span className="text-slate-600 text-xs font-bold uppercase tracking-wider">{period}</span>
                </div>
                <p className="text-[10px] text-slate-500 font-semibold">
                    {billingCycle === 'yearly' 
                        ? `That's ${formatCurrency((yearlyPrice / 12).toFixed(2))}/month` 
                        : `or ${monthlyCost} billed monthly`
                    }
                </p>
            </div>

            <div className="mb-8 grid grid-cols-2 gap-3">
                {plan.id === 'basic' && (
                    <>
                        <div className="text-center p-2 bg-blue-50 rounded-xl border border-blue-100">
                            <p className="text-[9px] font-black text-blue-700 uppercase">Projects</p>
                            <p className="text-sm font-black text-blue-900 mt-1">Up to 3</p>
                        </div>
                        <div className="text-center p-2 bg-purple-50 rounded-xl border border-purple-100">
                            <p className="text-[9px] font-black text-purple-700 uppercase">Storage</p>
                            <p className="text-sm font-black text-purple-900 mt-1">1 GB</p>
                        </div>
                    </>
                )}
                {plan.id === 'pro' && (
                    <>
                        <div className="text-center p-2 bg-green-50 rounded-xl border border-green-100">
                            <p className="text-[9px] font-black text-green-700 uppercase">Projects</p>
                            <p className="text-sm font-black text-green-900 mt-1">Unlimited</p>
                        </div>
                        <div className="text-center p-2 bg-pink-50 rounded-xl border border-pink-100">
                            <p className="text-[9px] font-black text-pink-700 uppercase">Storage</p>
                            <p className="text-sm font-black text-pink-900 mt-1">10 GB</p>
                        </div>
                    </>
                )}
                {plan.id === 'enterprise' && (
                    <>
                        <div className="text-center p-2 bg-yellow-50 rounded-xl border border-yellow-100">
                            <p className="text-[9px] font-black text-yellow-700 uppercase">Projects</p>
                            <p className="text-sm font-black text-yellow-900 mt-1">∞ Unlimited</p>
                        </div>
                        <div className="text-center p-2 bg-indigo-50 rounded-xl border border-indigo-100">
                            <p className="text-[9px] font-black text-indigo-700 uppercase">Storage</p>
                            <p className="text-sm font-black text-indigo-900 mt-1">Unlimited</p>
                        </div>
                    </>
                )}
            </div>

            <div className="mb-8 flex-grow">
                <p className="text-[9px] font-black text-slate-600 uppercase tracking-[0.15em] mb-4 block">
                    ✓ What's included
                </p>
                <FeatureList features={plan.features} notIncluded={plan.notIncluded} />
            </div>

            <button
                onClick={handleSelect}
                className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 group/btn relative overflow-hidden ${
                    plan.popular
                        ? 'btn-primary shadow-lg hover:shadow-glass-card'
                        : 'bg-gradient-to-r from-slate-900 to-slate-800 text-white hover:from-slate-800 hover:to-slate-700 shadow-md hover:shadow-glass-card border border-slate-700/50'
                }`}
                aria-label={`Get started with ${plan.name} plan`}
            >
                <span className="relative z-10">Get Started</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
            </button>

            <p className="text-[10px] text-slate-500 text-center mt-4 font-semibold">
                Free for 14 days. No credit card required.
            </p>
        </div>
    );
};

export default React.memo(PlanCard);
