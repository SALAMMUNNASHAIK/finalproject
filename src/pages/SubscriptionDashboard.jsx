import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';
import ActiveSubscriptionCard from '../components/subscription/ActiveSubscriptionCard';
import { Inbox, ArrowRight, Zap, Shield, BarChart2 } from 'lucide-react';
import Toast from '../components/common/Toast';

const SubscriptionDashboard = () => {
    const { activeSubscription, cancelSubscription, user } = useSubscription();
    const [toast, setToast] = useState(null);
    const [usage, setUsage] = useState({ api: 24, cloud: 40 });

    const navigate = useNavigate();
    React.useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    useEffect(() => {
        if (!activeSubscription) return;

        const interval = setInterval(() => {
            setUsage(prev => ({
                api: Math.min(100, Math.max(10, prev.api + (Math.random() * 4 - 2))),
                cloud: Math.min(100, Math.max(10, prev.cloud + (Math.random() * 2 - 1)))
            }));
        }, 3000);

        return () => clearInterval(interval);
    }, [activeSubscription]);

    const handleCancelClick = () => {
        if (window.confirm('Are you sure you want to cancel your subscription?')) {
            cancelSubscription();
            setToast({ message: 'Subscription cancelled successfully.', type: 'error' });
        }
    };

    const handleStartChat = () => {
        setToast({ message: 'Support chat initiated! Our team will respond within 15 minutes.', type: 'success' });
    };

    return (
        <div className="min-h-screen py-20 px-6 sm:px-8 bg-mesh">
            <div className="max-w-6xl mx-auto">
                <header className="mb-16 animate-fade-in-up">
                    <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-950 text-white mb-6 uppercase tracking-widest font-black text-[10px]">
                        User Console
                    </div>
                    <h1 className="text-2xl md:text-3xl font-black text-slate-950 uppercase tracking-tight">Account Overview</h1>
                    <p className="mt-4 text-slate-500 font-medium text-lg">Real-time metrics for your active infrastructure.</p>
                </header>

                {activeSubscription ? (
                    <div className="space-y-12">
                        <div className="animate-fade-in-up [animation-delay:100ms]">
                            <ActiveSubscriptionCard
                                subscription={activeSubscription}
                                onCancel={handleCancelClick}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up [animation-delay:200ms]">
                            <div className="md:col-span-2 glass-card p-10 md:p-14 rounded-[40px] border-slate-200">
                                <div className="flex items-center justify-between mb-10">
                                    <h3 className="font-black text-slate-950 uppercase tracking-widest flex items-center">
                                        <BarChart2 className="w-5 h-5 mr-3 text-primary-500" />
                                        Live Resource Usage
                                    </h3>
                                    <span className="text-[10px] font-black uppercase text-emerald-600 tracking-widest bg-emerald-50 px-3 py-1 rounded-full animate-pulse">Syncing...</span>
                                </div>

                                <div className="space-y-10">
                                    <div className="group">
                                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 transition-colors group-hover:text-primary-600">
                                            <span>API Queries</span>
                                            <span>{Math.round(usage.api * 100).toLocaleString()} / 10K requests</span>
                                        </div>
                                        <div className="w-full h-4 bg-slate-100/50 rounded-full overflow-hidden border border-slate-100 p-1">
                                            <div
                                                className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-1000 shadow-sm"
                                                style={{ width: `${usage.api}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="group">
                                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 transition-colors group-hover:text-indigo-600">
                                            <span>Cloud Storage</span>
                                            <span>{(usage.cloud / 20).toFixed(2)}GB / {activeSubscription.plan.name === 'Starter' ? '1GB' : activeSubscription.plan.name === 'Professional' ? '10GB' : 'Unlimited'}</span>
                                        </div>
                                        <div className="w-full h-4 bg-slate-100/50 rounded-full overflow-hidden border border-slate-100 p-1">
                                            <div
                                                className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-full transition-all duration-1000 shadow-sm"
                                                style={{ width: `${usage.cloud}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="group opacity-50">
                                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                                            <span>Shared Nodes</span>
                                            <span>0 / 5 Slots</span>
                                        </div>
                                        <div className="w-full h-4 bg-slate-100/50 rounded-full overflow-hidden border border-slate-100 p-1">
                                            <div className="h-full bg-slate-300 rounded-full w-[0%]" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-8">
                                <div className="glass-card p-10 rounded-[40px] border-slate-200 flex flex-col justify-center items-center text-center group hover:bg-slate-950 transition-all duration-500">
                                    <div className="w-16 h-16 bg-primary-100 rounded-3xl flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all shadow-lg shadow-primary-100">
                                        <Zap className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-black text-slate-950 group-hover:text-white uppercase tracking-widest transition-colors">Expert  Support</h3>
                                    <p className="text-sm text-slate-500 group-hover:text-slate-400 mt-4 leading-relaxed font-medium transition-colors">Get answers in under 15 minutes with our dedicated concierge.</p>
                                    <button 
                                        onClick={handleStartChat}
                                        className="mt-8 text-primary-600 group-hover:text-white font-black text-xs uppercase tracking-[0.2em] border-b-2 border-primary-100 group-hover:border-white/20 pb-1"
                                    >
                                        Start Chat
                                    </button>
                                </div>

                                <div className="glass-card-dark p-8 rounded-[40px] flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                                        <Shield className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-white font-black text-xs uppercase tracking-widest">Enhanced Security</p>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase mt-1">Status: Operational</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-24 glass-card rounded-[40px] border-slate-200 animate-fade-in shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-mesh opacity-50 -z-10"></div>
                        <div className="mx-auto w-32 h-32 bg-slate-50 rounded-[40px] flex items-center justify-center text-slate-200 mb-10 shadow-inner">
                            <Inbox className="w-12 h-12" />
                        </div>
                        <h2 className="text-3xl font-black text-slate-950 uppercase tracking-tight">there is no active plan </h2>
                        <p className="mt-4 text-slate-500 font-medium text-lg max-w-sm mx-auto">
                            Your dashboard is empty because you haven't selected a mission-critical plan yet.
                        </p>
                        <Link
                            to="/"
                            className="mt-12 btn-primary inline-flex items-center"
                        >
                            <Zap className="w-5 h-5 mr-3" />
                            <span>Explore Plans</span>
                            <ArrowRight className="w-5 h-5 ml-4" />
                        </Link>
                    </div>
                )}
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

export default SubscriptionDashboard;
