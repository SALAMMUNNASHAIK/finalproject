import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Check, Smartphone, Shield, Zap, Sparkles } from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';
import { addOns } from '../data/plansData';
import { formatCurrency } from '../utils/priceCalculator';

const PlanDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const {
        selectedPlan,
        setSelectedPlanID,
        billingCycle,
        selectedAddOnIDs,
        toggleAddOn
    } = useSubscription();

    useEffect(() => {
        if (!selectedPlan || selectedPlan.id !== id) {
            setSelectedPlanID(id);
        }
    }, [id, selectedPlan, setSelectedPlanID]);

    if (!selectedPlan) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-mesh">
                <div className="text-center glass-card p-12 rounded-[40px] animate-fade-in">
                    <h2 className="text-3xl font-black text-slate-950 uppercase tracking-tight">Plan not found</h2>
                    <p className="mt-4 text-slate-500 font-medium">The plan you're looking for doesn't exist.</p>
                    <Link to="/" className="mt-8 btn-primary inline-flex items-center">
                        <ChevronLeft className="w-5 h-5 mr-2" />
                        Back to plans
                    </Link>
                </div>
            </div>
        );
    }

    const getAddOnIcon = (id) => {
        switch (id) {
            case 'storage': return <Smartphone className="w-6 h-6" />;
            case 'security': return <Shield className="w-6 h-6" />;
            case 'support': return <Zap className="w-6 h-6" />;
            default: return <Sparkles className="w-6 h-6" />;
        }
    };

    return (
        <div className="min-h-screen py-20 px-6 sm:px-8 bg-mesh">
            <div className="max-w-6xl mx-auto">
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center text-slate-500 hover:text-primary-600 transition-all mb-12 font-bold group bg-white/50 px-6 py-2 rounded-full border border-slate-200 w-fit"
                >
                    <ChevronLeft className="w-5 h-5 mr-1 transform group-hover:-translate-x-1 transition-transform" />
                    Back to pricing
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8 space-y-8 animate-fade-in-up">
                        <div className="glass-card rounded-[40px] p-10 md:p-16 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>

                            <div className="relative z-10">
                                <span className="badge-premium mb-6">Configuration</span>
                                <h1 className="text-3xl md:text-4xl font-black text-slate-950 mb-4 tracking-tight uppercase">
                                    {selectedPlan.name}
                                </h1>
                                <p className="text-slate-500 text-xl mb-10 font-medium leading-relaxed max-w-2xl">
                                    {selectedPlan.description}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-10 border-y border-slate-100 mb-12">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Base Price</p>
                                        <div className="flex items-baseline">
                                            <span className="text-3xl font-black text-slate-950">
                                                {formatCurrency(billingCycle === 'yearly' ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice)}
                                            </span>
                                            <span className="ml-2 text-slate-400 font-bold">/ {billingCycle === 'yearly' ? 'yr' : 'mo'}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Billing Cycle</p>
                                        <div className="flex items-center space-x-2">
                                            <span className="px-4 py-1 bg-slate-950 text-white rounded-full text-xs font-black uppercase tracking-widest leading-none">
                                                {billingCycle}
                                            </span>
                                            {billingCycle === 'yearly' && <span className="text-emerald-600 font-black text-xs uppercase tracking-widest animate-pulse">20% Saved</span>}
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-xl font-black text-slate-950 mb-8 uppercase tracking-widest flex items-center">
                                    <Sparkles className="w-5 h-5 mr-3 text-primary-500" />
                                    Custom Add-ons
                                </h3>

                                <div className="grid grid-cols-1 gap-4">
                                    {addOns.map((addon) => {
                                        const isSelected = selectedAddOnIDs.includes(addon.id);
                                        const addonPrice = billingCycle === 'yearly' ? addon.price * 10 : addon.price;

                                        return (
                                            <label
                                                key={addon.id}
                                                className={`group flex items-center justify-between p-6 rounded-[28px] border-2 transition-all cursor-pointer ${isSelected
                                                        ? 'border-primary-500 bg-primary-50/30'
                                                        : 'border-slate-100 bg-white/50 hover:border-slate-200 hover:bg-white'
                                                    }`}
                                            >
                                                <div className="flex items-center space-x-5">
                                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isSelected ? 'bg-primary-600 text-white shadow-lg shadow-primary-200 scale-110' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-500'
                                                        }`}>
                                                        {getAddOnIcon(addon.id)}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className={`text-lg font-black tracking-tight ${isSelected ? 'text-primary-950' : 'text-slate-700'}`}>
                                                            {addon.name}
                                                        </span>
                                                        <span className="text-xs text-slate-500 font-medium">Enhanced capabilities for your workflow</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center space-x-6">
                                                    <span className={`font-black text-lg ${isSelected ? 'text-primary-700' : 'text-slate-900'}`}>
                                                        +{formatCurrency(addonPrice)}
                                                    </span>
                                                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-primary-600 border-primary-600' : 'border-slate-300'
                                                        }`}>
                                                        {isSelected && <Check className="w-4 h-4 text-white" />}
                                                    </div>
                                                    <input
                                                        type="checkbox"
                                                        className="hidden"
                                                        checked={isSelected}
                                                        onChange={() => toggleAddOn(addon.id)}
                                                    />
                                                </div>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-4 animate-fade-in-up [animation-delay:200ms]">
                        <div className="glass-card-dark rounded-[40px] p-10 sticky top-24 text-white">
                            <h3 className="text-xl font-black uppercase tracking-widest mb-10 border-b border-white/10 pb-6">Summary</h3>

                            <div className="space-y-6 mb-12">
                                <div className="flex justify-between items-center group">
                                    <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">Plan</span>
                                    <span className="font-black text-lg">{selectedPlan.name}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">Features</span>
                                    <span className="font-black text-lg">{selectedPlan.features.length} Items</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-400 font-bold text-sm uppercase tracking-wider">Add-ons</span>
                                    <span className="font-black text-lg">{selectedAddOnIDs.length} Selected</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-12">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Included Features</p>
                                <ul className="space-y-4">
                                    {selectedPlan.features.slice(0, 4).map((f, i) => (
                                        <li key={i} className="flex items-start text-sm font-medium text-slate-300">
                                            <div className="mr-3 w-5 h-5 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                                                <Check className="w-3 h-3 text-primary-400" />
                                            </div>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="pt-10 border-t border-white/10 flex flex-col space-y-6">
                                <button
                                    onClick={() => navigate('/checkout')}
                                    className="btn-primary w-full py-5 text-sm uppercase font-black tracking-[0.2em]"
                                >
                                    Proceed to Checkout
                                </button>
                                <div className="flex items-center justify-center space-x-2 text-slate-500">
                                    <Shield className="w-4 h-4" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Secure Handshake</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlanDetailsPage;
