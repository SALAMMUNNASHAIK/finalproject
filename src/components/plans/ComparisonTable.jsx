import React from 'react';
import { Check, X } from 'lucide-react';

const ComparisonTable = () => {
    const features = [
        { name: 'Price', icon: '💰', key: 'price' },
        { name: 'Storage', icon: '💾', key: 'storage' },
        { name: 'Support', icon: '🎧', key: 'support' },
        { name: 'Projects', icon: '📁', key: 'projects' },
        { name: 'Analytics', icon: '📊', key: 'analytics' },
        { name: 'SLA', icon: '🛡️', key: 'sla' },
        { name: 'Security', icon: '🔐', key: 'security' },
        { name: 'API', icon: '🔌', key: 'api' },
    ];

    const planData = [
        {
            name: 'Basic',
            icon: '🚀',
            values: {
                price: '₹499',
                storage: '10GB',
                support: 'Email',
                projects: '3',
                analytics: 'Basic',
                sla: false,
                security: false,
                api: false
            }
        },
        {
            name: 'Pro',
            icon: '⚡',
            popular: true,
            values: {
                price: '₹999',
                storage: '100GB',
                support: 'Priority',
                projects: 'Unlimited',
                analytics: 'Advanced',
                sla: false,
                security: false,
                api: true
            }
        },
        {
            name: 'Enterprise',
            icon: '👑',
            values: {
                price: '₹1999',
                storage: 'Unlimited',
                support: '24/7',
                projects: 'Unlimited',
                analytics: 'Real-time',
                sla: true,
                security: true,
                api: true
            }
        }
    ];

    return (
        <div className="mt-32 w-full animate-fade-in-up [animation-delay:600ms]">
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 border border-primary-200 mb-6">
                    <span className="text-sm font-black text-primary-700 uppercase tracking-widest">In-depth Matrix</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-950 uppercase tracking-tight mb-4">
                    Plan Overview
                </h2>
                <p className="text-slate-500 text-base font-medium max-w-2xl mx-auto">
                    Compare our plans horizontally to find the best fit for your workflow.
                </p>
            </div>

            <div className="overflow-hidden rounded-3xl border-2 border-slate-200 glass-card shadow-glass-card">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse bg-white">
                        <thead>
                            <tr className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-white border-b border-slate-700">
                                <th className="py-6 px-8 text-[11px] font-black uppercase tracking-[0.25em]">
                                    Plan
                                </th>
                                {features.map((feature, idx) => (
                                    <th
                                        key={idx}
                                        className="py-5 px-4 text-[9px] font-black uppercase tracking-[0.2em] text-center min-w-[110px]"
                                    >
                                        <div className="text-lg mb-2">{feature.icon}</div>
                                        {feature.name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {planData.map((plan, idx) => (
                                <tr
                                    key={idx}
                                    className={`group hover:bg-slate-50 transition-colors ${plan.popular ? 'bg-primary-50/20' : idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
                                >
                                    <td className="py-6 px-8 text-sm font-black text-slate-900 flex items-center gap-3 min-w-[180px]">
                                        <span className="text-2xl">{plan.icon}</span>
                                        <div>
                                            <p>{plan.name}</p>
                                            {plan.popular && <span className="text-[9px] text-primary-600 font-black uppercase tracking-widest bg-primary-100 px-2 py-0.5 rounded-full">Popular</span>}
                                        </div>
                                    </td>

                                    {features.map((feature) => {
                                        const value = plan.values[feature.key];
                                        return (
                                            <td key={feature.key} className="py-6 px-6 text-center">
                                                {typeof value === 'boolean' ? (
                                                    value ? (
                                                        <div className="mx-auto w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center shadow-sm">
                                                            <Check className="w-4 h-4 text-emerald-600 font-bold" />
                                                        </div>
                                                    ) : (
                                                        <X className="w-5 h-5 mx-auto text-slate-300" />
                                                    )
                                                ) : (
                                                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-black ${feature.key === 'price' ? 'bg-slate-950 text-white' : 'bg-slate-100 text-slate-900'
                                                        }`}>
                                                        {value}
                                                    </div>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ComparisonTable);
