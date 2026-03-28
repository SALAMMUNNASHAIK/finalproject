import React, { useState } from 'react';
import { plans } from '../data/plansData';
import PlanCard from '../components/plans/PlanCard';
import BillingToggle from '../components/plans/BillingToggle';
import ComparisonTable from '../components/plans/ComparisonTable';
import { useSubscription } from '../context/SubscriptionContext';
import { Zap, Shield, Headphones, TrendingUp, CheckCircle2 } from 'lucide-react';

const PlansPage = () => {
    const { billingCycle, setBillingCycle } = useSubscription();
    const [activeTab, setActiveTab] = useState('plans');

    return (
        <div id="main-content" className="min-h-screen pb-32 bg-mesh overflow-hidden">
            <section className="relative pt-32 pb-56 px-6 sm:px-8 text-center">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
                    <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
                    <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob [animation-delay:2000ms]"></div>
                    <div className="absolute -bottom-8 left-20 w-96 h-96 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob [animation-delay:4000ms]"></div>
                </div>

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-100 to-indigo-100 border border-primary-200 mb-10 animate-fade-in-up shadow-lg">
                        <Zap className="w-4 h-4 text-primary-600 animate-pulse" />
                        <span className="text-sm font-black text-primary-700 uppercase tracking-wider">Simple. Transparent. Powerful.</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tighter leading-[1.15] mb-6 animate-fade-in-up">
                        Plans that grow
                        <br />
                        <span className="gradient-text">with your business</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-semibold leading-relaxed animate-fade-in-up [animation-delay:100ms]">
                        Start free, upgrade when you're ready. No credit card required. Cancel anytime.
                        <span className="block mt-2 text-primary-600 font-bold">Choose the perfect plan for your needs.</span>
                    </p>

                    <div className="mt-12 grid grid-cols-3 gap-6 max-w-2xl mx-auto animate-fade-in-up [animation-delay:150ms]">
                        <div className="text-center">
                            <p className="text-2xl font-black text-primary-600">50K+</p>
                            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-1">Active Users</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-black text-indigo-600">99.9%</p>
                            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-1">Uptime SLA</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl font-black text-violet-600">24/7</p>
                            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide mt-1">Support</p>
                        </div>
                    </div>

                    <div className="mt-16 animate-fade-in-up [animation-delay:250ms]">
                        <BillingToggle cycle={billingCycle} onChange={setBillingCycle} />
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { icon: Shield, title: "Enterprise Security", desc: "Bank-level encryption & compliance" },
                        { icon: Headphones, title: "Expert Support", desc: "Dedicated team for Enterprise plans" },
                        { icon: TrendingUp, title: "Scale Effortlessly", desc: "Grow from startup to enterprise" }
                    ].map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={idx}
                                className="p-8 glass-card rounded-3xl border border-white/40 hover:shadow-glass-card transition-all duration-300 animate-fade-in-up"
                                style={{ animationDelay: `${300 + idx * 100}ms` }}
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                                    <Icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-slate-600 font-medium">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 sm:px-8 relative">
                <div className="text-center mb-10">
                    <span className="text-sm font-black text-primary-600 uppercase tracking-widest">Pricing Plans</span>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-950 mt-3">
                        Choose your plan
                    </h2>
                    <p className="mt-4 text-slate-600 font-medium max-w-2xl mx-auto">
                        All plans include core features. Upgrade for advanced capabilities.
                    </p>
                </div>

                <div className="mb-10 flex justify-center items-center gap-3" role="tablist" aria-label="Plan content tabs">
                    {['plans', 'comparison'].map((tab) => (
                        <button
                            key={tab}
                            id={tab === 'plans' ? 'plan-cards-tab' : 'comparison-matrix-tab'}
                            onClick={() => setActiveTab(tab)}
                            role="tab"
                            aria-selected={activeTab === tab}
                            className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === tab ? 'bg-primary-600 text-white shadow-lg' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'}`}
                            tabIndex={0}
                        >
                            {tab === 'plans' ? 'Plan Cards' : 'Comparison Matrix'}
                        </button>
                    ))}
                </div>

                {activeTab === 'plans' ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch" role="tabpanel" aria-labelledby="plan-cards-tab">
                        {plans.map((plan, index) => (
                            <div
                                key={plan.id}
                                className="animate-fade-in-up transform transition-all duration-500 hover:scale-105"
                                style={{ animationDelay: `${400 + index * 100}ms` }}
                            >
                                <PlanCard plan={plan} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div role="tabpanel" aria-labelledby="comparison-matrix-tab" className="animate-fade-in-up [animation-delay:500ms]">
                        <ComparisonTable />
                    </div>
                )}

                <div className="mt-20 p-10 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-3xl text-center animate-fade-in-up [animation-delay:700ms]">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                        <span className="text-sm font-black text-emerald-700 uppercase tracking-wide">Money-Back Guarantee</span>
                    </div>
                    <p className="text-lg font-bold text-emerald-900">
                        Not satisfied? Get a full refund within 30 days. No questions asked.
                    </p>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 sm:px-8 mt-48 mb-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-slate-950 mb-4">What's included in every plan</h2>
                    <p className="text-slate-600 font-medium text-lg">Access powerful features from day one</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        "Real-time analytics dashboard",
                        "API access & webhooks",
                        "Custom integrations",
                        "Dedicated account manager",
                        "Advanced security features",
                        "Priority email support",
                        "30-day money-back guarantee",
                        "Flexible billing options",
                        "Team collaboration tools"
                    ].map((benefit, idx) => (
                        <div
                            key={idx}
                            className="flex items-start gap-4 p-6 glass-card rounded-2xl hover:shadow-glass-card transition-all duration-300 animate-fade-in-up"
                            style={{ animationDelay: `${(idx * 100) + 800}ms` }}
                        >
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-600 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-1">
                                <span className="text-white font-black text-sm">✓</span>
                            </div>
                            <span className="font-semibold text-slate-900">{benefit}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-6 sm:px-8 mt-32 text-center mb-32 animate-fade-in-up [animation-delay:900ms]">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 border border-primary-200 mb-6">
                    <span className="text-sm font-black text-primary-700 uppercase">FAQ</span>
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4">Frequently asked questions</h2>
                <p className="text-slate-600 text-lg font-medium mb-16">Everything you need to know about plans and billing</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    {[
                        {
                            q: "Can I change plans later?",
                            a: "Yes! Upgrade or downgrade anytime. Changes take effect in your next billing cycle. Pro-rated refunds apply if you downgrade mid-cycle."
                        },
                        {
                            q: "What happens after my trial?",
                            a: "Your trial converts to a paid subscription. You can cancel anytime before the trial ends through your dashboard with no penalty."
                        },
                        {
                            q: "Do you offer refunds?",
                            a: "Absolutely! We offer a 30-day money-back guarantee if you're not completely satisfied with our service."
                        },
                        {
                            q: "Is there a setup fee?",
                            a: "No setup fees ever. You only pay the monthly or annual subscription price. Simple and transparent!"
                        }
                    ].map((faq, idx) => (
                        <div
                            key={idx}
                            className="p-8 rounded-3xl bg-white border-2 border-slate-100 hover:border-primary-300 hover:shadow-glass-card transition-all duration-300 group"
                        >
                            <h3 className="font-black text-slate-900 text-lg mb-3 group-hover:text-primary-600 transition-colors">
                                {faq.q}
                            </h3>
                            <p className="text-slate-600 leading-relaxed font-medium">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default PlansPage;
