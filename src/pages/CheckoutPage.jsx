import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, ArrowLeft, ChevronRight } from 'lucide-react';
import SummarySidebar from '../components/subscription/SummarySidebar';
import { useSubscription } from '../context/SubscriptionContext';
import Toast from '../components/common/Toast';
import Loader from '../components/common/Loader';

const CheckoutPage = () => {
    const navigate = useNavigate();
    const { simulateSubscription, selectedPlan, user } = useSubscription();
    const [isProcessing, setIsProcessing] = useState(false);
    const [toast, setToast] = useState(null);
    const [cvv, setCvv] = useState('');

    // ensure only logged-in users can checkout
    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleCVVChange = (e) => {
        const value = e.target.value.replace(/\D/g, '').slice(0, 3);
        setCvv(value);
    };

    const handleCheckout = async () => {
        if (cvv.length !== 3) {
            setToast({ message: 'Please enter a valid 3-digit security code.', type: 'error' });
            return;
        }

        setIsProcessing(true);
        try {
            await simulateSubscription();
            setToast({ message: 'Subscription activated successfully!', type: 'success' });
            setTimeout(() => {
                navigate('/subscription');
            }, 1500);
        } catch (err) {
            setToast({ message: err || 'Transaction failed. Please try again.', type: 'error' });
        } finally {
            setIsProcessing(false);
        }
    };

    if (!selectedPlan) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-mesh">
                <div className="text-center glass-card p-12 animate-fade-in rounded-[40px]">
                    <h2 className="text-2xl font-black text-slate-950 uppercase tracking-tight">No plan selected</h2>
                    <button onClick={() => navigate('/')} className="mt-8 btn-primary">
                        Choose a plan
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-20 px-6 sm:px-8 bg-mesh">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center space-x-4 mb-12">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary-600 hover:border-primary-200 transition-all shadow-sm"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-black text-slate-950 uppercase tracking-tight">Checkout</h1>
                        <p className="text-slate-400 text-xs font-black uppercase tracking-widest mt-1">Order Review & Payment</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-7 space-y-8 animate-fade-in-up">
                        <div className="glass-card rounded-[40px] p-10 md:p-14 border-slate-200 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-12">
                                    <h3 className="text-xl font-black text-slate-950 uppercase tracking-widest flex items-center">
                                        <CreditCard className="w-6 h-6 mr-3 text-primary-600" />
                                        Payment Details
                                    </h3>
                                    <div className="flex space-x-2">
                                        <div className="w-10 h-6 bg-slate-950/5 rounded-md border border-slate-200"></div>
                                        <div className="w-10 h-6 bg-slate-950/5 rounded-md border border-slate-200"></div>
                                        <div className="w-10 h-6 bg-slate-950/5 rounded-md border border-slate-200"></div>
                                    </div>
                                </div>

                                {isProcessing ? (
                                    <div className="py-12">
                                        <Loader message="Securing your global access..." />
                                    </div>
                                ) : (
                                    <div className="space-y-8">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Cardholder</label>
                                                <input type="text" className="input-field cursor-not-allowed bg-slate-50/50" value="Demo University Student" disabled />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Card Number</label>
                                                <input type="text" className="input-field cursor-not-allowed bg-slate-50/50" value="•••• •••• •••• 1234" disabled />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Expiry Date</label>
                                                <input type="text" className="input-field cursor-not-allowed bg-slate-50/50" value="06 / 2028" disabled />
                                            </div>
                                            <div className="space-y-3">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Security Code</label>
                                                <input
                                                    type="password"
                                                    className="input-field"
                                                    placeholder="•••"
                                                    value={cvv}
                                                    onChange={handleCVVChange}
                                                    maxLength={3}
                                                />
                                            </div>
                                        </div>

                                        <div className="p-6 bg-emerald-50/50 rounded-3xl border border-emerald-100 flex items-start">
                                            <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mr-4 shrink-0">
                                                <Lock className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-emerald-950 font-black text-xs uppercase tracking-widest">Safe Sandbox</p>
                                                <p className="text-emerald-700 text-sm font-medium mt-1 leading-relaxed">
                                                    Project deployment is in Demo Mode. Your card will not be charged.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-8 py-4 opacity-40">
                            <div className="flex items-center space-x-2">
                                <ShieldCheck className="w-5 h-5 text-slate-900" />
                                <span className="text-[10px] font-black uppercase tracking-widest">PCI Level 1</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Lock className="w-5 h-5 text-slate-900" />
                                <span className="text-[10px] font-black uppercase tracking-widest">256-Bit SSL</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <ChevronRight className="w-5 h-5 text-slate-900 rotate-90" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Verified Merchant</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 animate-fade-in-up [animation-delay:200ms]">
                        <SummarySidebar onConfirm={handleCheckout} isProcessing={isProcessing} />
                    </div>
                </div>
            </div>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
};

export default CheckoutPage;
