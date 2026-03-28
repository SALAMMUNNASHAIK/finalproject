import React, { useState } from 'react';
import { streamingServices, comparisonCategories } from '../../data/streamingServicesData';
import { TrendingDown, Zap, Award } from 'lucide-react';
import { formatCurrency } from '../../utils/priceCalculator';

const StreamingComparison = () => {
    const [selectedCategory, setSelectedCategory] = useState('Streaming');
    const [selectedServices, setSelectedServices] = useState(['netflix', 'amazon-prime', 'disney-plus']);

    const toggleService = (serviceId) => {
        setSelectedServices(prev =>
            prev.includes(serviceId)
                ? prev.filter(id => id !== serviceId)
                : [...prev, serviceId]
        );
    };

    const filteredServices = streamingServices
        .filter(s => s.category === selectedCategory)
        .filter(s => selectedServices.includes(s.id));

    const getCheapestPlan = (plans) => {
        return Math.min(...plans.map(p => p.monthlyPrice));
    };

    const getMostExpensivePlan = (plans) => {
        return Math.max(...plans.map(p => p.monthlyPrice));
    };

    const getCheapestService = () => {
        if (filteredServices.length === 0) return null;
        return filteredServices.reduce((prev, current) =>
            getCheapestPlan(prev.plans) < getCheapestPlan(current.plans) ? prev : current
        );
    };

    return (
        <div className="min-h-screen pb-20 bg-mesh pt-24">
            <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-16 relative">
                <div className="absolute inset-0 -z-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob [animation-delay:4000ms]"></div>
                    <div className="absolute -bottom-8 left-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob [animation-delay:2000ms]"></div>
                </div>
                <div className="text-center animate-fade-in-up relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-100 to-indigo-100 border border-primary-200 mb-6">
                        <Zap className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-bold text-primary-700">Save Money on Subscriptions</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-950 mb-4 leading-tight">
                        <span className="gradient-text">Compare & Save</span>
                        <br />
                        on your favorite services
                    </h1>
                    <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
                        Side-by-side pricing comparison. Find the best deals, discover hidden discounts, and optimize your subscription budget today.
                    </p>
                </div>
            </section>

            {/* Category Filter with Enhanced Styling */}
            <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-12">
                <div className="flex flex-wrap gap-3 justify-center">
                    {Object.keys(comparisonCategories).map((category) => (
                        <button
                            key={category}
                            onClick={() => {
                                setSelectedCategory(category);
                                setSelectedServices([]);
                            }}
                            className={`px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 ${
                                selectedCategory === category
                                    ? 'bg-gradient-to-r from-primary-600 to-indigo-600 text-white shadow-glass-card scale-105'
                                    : 'bg-white text-slate-900 border-2 border-slate-200 hover:border-primary-400 hover:shadow-md'
                            }`}
                            style={{
                                animation: selectedCategory === category ? `slideIn 0.3s ease-out` : 'none'
                            }}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </section>

            {/* Service Selection Grid with Enhanced Cards */}
            <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-12">
                <div className="mb-8">
                    <h2 className="text-3xl font-black text-slate-900 mb-2">Select Services</h2>
                    <p className="text-slate-600 font-medium">Pick 2 or more to compare</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {streamingServices
                        .filter(s => s.category === selectedCategory)
                        .map((service) => {
                            const isSelected = selectedServices.includes(service.id);
                            const cheapestPlan = service.plans.reduce((prev, current) =>
                                prev.monthlyPrice < current.monthlyPrice ? prev : current
                            );
                            
                            return (
                                <button
                                    key={service.id}
                                    onClick={() => toggleService(service.id)}
                                    className={`relative p-5 rounded-3xl border-2 transition-all duration-300 transform hover:scale-110 flex items-center justify-center flex-col gap-3 group overflow-hidden ${
                                        isSelected
                                            ? 'border-primary-600 bg-gradient-to-br from-primary-50 to-indigo-50 shadow-glass-card'
                                            : 'border-slate-200 bg-white hover:border-primary-300 hover:shadow-lg'
                                    }`}
                                >
                                    {isSelected && (
                                        <div className="absolute top-2 right-2 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
                                            ✓
                                        </div>
                                    )}
                                    <span className="text-4xl group-hover:scale-125 transition-transform duration-300">{service.logo}</span>
                                    <div className="text-center">
                                        <p className={`text-sm font-black transition-colors ${
                                            isSelected ? 'text-primary-900' : 'text-slate-900'
                                        }`}>
                                            {service.name}
                                        </p>
                                        <p className="text-xs text-slate-500 font-semibold mt-1">
                                            from {formatCurrency(cheapestPlan.monthlyPrice)}/mo
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                </div>
            </section>

            {/* Comparison Table with Enhanced Styling */}
            {filteredServices.length > 0 ? (
                <section className="max-w-7xl mx-auto px-6 sm:px-8">
                    {/* Table Header Info */}
                    <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
                        <div>
                            <h2 className="text-3xl font-black text-slate-900">Price Comparison</h2>
                            <p className="text-slate-600 font-medium mt-1">Comparing {filteredServices.length} services</p>
                        </div>
                        {getCheapestService() && (
                            <div className="px-4 py-3 bg-gradient-to-r from-emerald-100 to-teal-100 border border-emerald-300 rounded-2xl flex items-center gap-2">
                                <TrendingDown className="w-5 h-5 text-emerald-600" />
                                <div>
                                    <p className="text-xs text-emerald-700 font-semibold">CHEAPEST OPTION</p>
                                    <p className="text-sm font-black text-emerald-900">{getCheapestService().name}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="overflow-x-auto rounded-3xl shadow-lg border border-slate-200">
                        <table className="w-full bg-white">
                            <thead>
                                <tr className="bg-gradient-to-r from-slate-900 to-slate-800">
                                    <th className="text-left py-6 px-6 font-black text-white">Service</th>
                                    {filteredServices.map(service => (
                                        <th
                                            key={service.id}
                                            className="text-center py-6 px-4 font-black text-white min-w-[200px]"
                                        >
                                            <div className="flex flex-col items-center gap-2">
                                                <span className="text-3xl animate-bounce">{service.logo}</span>
                                                <span className="text-sm">{service.name}</span>
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {/* Price Range Row */}
                                <tr className="border-t-2 border-slate-200 hover:bg-slate-50 transition-colors">
                                    <td className="py-6 px-6 font-bold text-slate-900 bg-slate-50">Price Range</td>
                                    {filteredServices.map(service => {
                                        const min = getCheapestPlan(service.plans);
                                        const max = getMostExpensivePlan(service.plans);
                                        const isCheapest = service === getCheapestService();
                                        
                                        return (
                                            <td 
                                                key={service.id} 
                                                className={`text-center py-6 px-4 ${isCheapest ? 'bg-gradient-to-b from-emerald-50 to-transparent' : ''}`}
                                            >
                                                <div className="flex flex-col gap-2 items-center">
                                                    {min === max ? (
                                                        <div className={`inline-block px-4 py-2 rounded-full font-black text-white ${
                                                            isCheapest 
                                                                ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                                                                : 'bg-gradient-to-r from-primary-600 to-indigo-600'
                                                        }`}>
                                                            {formatCurrency(min)}/mo
                                                        </div>
                                                    ) : (
                                                        <>
                                                            <span className="text-xs font-semibold text-slate-500">from</span>
                                                            <div className={`inline-block px-4 py-2 rounded-full font-black text-white ${
                                                                isCheapest 
                                                                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500' 
                                                                    : 'bg-gradient-to-r from-primary-600 to-indigo-600'
                                                            }`}>
                                                                {formatCurrency(min)} - {formatCurrency(max)}/mo
                                                            </div>
                                                        </>
                                                    )}
                                                    {isCheapest && (
                                                        <div className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-500 text-white rounded-full text-xs font-black mt-2">
                                                            <Award className="w-3 h-3" /> Best Deal
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>

                                {/* Plans Details */}
                                {Math.max(...filteredServices.map(s => s.plans.length)) > 0 &&
                                    filteredServices[0].plans.map((_, planIndex) => (
                                        <React.Fragment key={planIndex}>
                                            <tr className="border-t-2 border-slate-300 bg-gradient-to-r from-slate-100 to-slate-50">
                                                <td colSpan="100%" className="py-4 px-6 font-black text-slate-900 text-lg">
                                                    Plan #{planIndex + 1}
                                                </td>
                                            </tr>

                                            {/* Plan Name Row */}
                                            <tr className="border-t border-slate-200 hover:bg-slate-50 transition-colors">
                                                <td className="py-5 px-6 font-bold text-slate-900 bg-slate-50">Tier</td>
                                                {filteredServices.map(service => (
                                                    <td key={service.id} className="text-center py-5 px-4">
                                                        {service.plans[planIndex] ? (
                                                            <span className="inline-block px-3 py-2 bg-slate-200 rounded-lg font-bold text-slate-900 text-sm">
                                                                {service.plans[planIndex].tier}
                                                            </span>
                                                        ) : (
                                                            <span className="text-2xl text-slate-300">—</span>
                                                        )}
                                                    </td>
                                                ))}
                                            </tr>

                                            {/* Price Row */}
                                            <tr className="border-t border-slate-200 hover:bg-slate-50 transition-colors">
                                                <td className="py-5 px-6 font-bold text-slate-900 bg-slate-50">💰 Price</td>
                                                {filteredServices.map(service => (
                                                    <td key={service.id} className="text-center py-5 px-4">
                                                        {service.plans[planIndex] ? (
                                                            <div className="flex flex-col gap-2">
                                                                <div className="inline-block px-4 py-2 bg-gradient-to-r from-primary-600 to-indigo-600 text-white rounded-xl font-black">
                                                                    {formatCurrency(service.plans[planIndex].monthlyPrice)}
                                                                </div>
                                                                <span className="text-xs font-semibold text-slate-500">
                                                                    {formatCurrency((service.plans[planIndex].monthlyPrice * 12).toFixed(2))}/yr
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <span className="text-2xl text-slate-300">—</span>
                                                        )}
                                                    </td>
                                                ))}
                                            </tr>

                                            {/* Features Row */}
                                            <tr className="border-t border-slate-200 hover:bg-slate-50 transition-colors">
                                                <td className="py-5 px-6 font-bold text-slate-900 bg-slate-50">✨ Features</td>
                                                {filteredServices.map(service => (
                                                    <td key={service.id} className="text-center py-5 px-4">
                                                        {service.plans[planIndex] ? (
                                                            <ul className="text-sm text-slate-700 space-y-2">
                                                                {service.plans[planIndex].features.slice(0, 3).map((feature, idx) => (
                                                                    <li key={idx} className="flex items-center gap-2 justify-center font-semibold">
                                                                        <span className="text-xl">✓</span>
                                                                        <span>{feature}</span>
                                                                    </li>
                                                                ))}
                                                                {service.plans[planIndex].features.length > 3 && (
                                                                    <li className="text-xs text-primary-600 font-black pt-1 border-t border-slate-200 pt-2">
                                                                        +{service.plans[planIndex].features.length - 3} more
                                                                    </li>
                                                                )}
                                                            </ul>
                                                        ) : (
                                                            <span className="text-2xl text-slate-300">—</span>
                                                        )}
                                                    </td>
                                                ))}
                                            </tr>
                                        </React.Fragment>
                                    ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Enhanced Savings Calculator */}
                    <div className="mt-16 p-10 glass-card rounded-3xl border-2 border-white/30 bg-gradient-to-br from-white/80 to-primary-50/50">
                        <div className="flex items-center gap-3 mb-8">
                            <TrendingDown className="w-8 h-8 text-primary-600" />
                            <h3 className="text-3xl font-black text-slate-900">Annual Cost Summary</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredServices.map((service) => {
                                const cheapestPlan = service.plans.reduce((prev, current) =>
                                    prev.monthlyPrice < current.monthlyPrice ? prev : current
                                );
                                const monthlyAnnual = cheapestPlan.monthlyPrice * 12;
                                const yearlyAnnual = cheapestPlan.yearlyPrice;
                                const savings = monthlyAnnual - yearlyAnnual;
                                const isCheapest = service === getCheapestService();

                                return (
                                    <div 
                                        key={service.id} 
                                        className={`relative p-6 rounded-3xl border-2 transition-all duration-300 ${
                                            isCheapest
                                                ? 'bg-gradient-to-br from-emerald-100 to-teal-50 border-emerald-400 shadow-glass-card'
                                                : 'bg-gradient-to-br from-slate-50 to-slate-100 border-slate-300 hover:shadow-glass-card'
                                        }`}
                                    >
                                        {isCheapest && (
                                            <div className="absolute -top-3 -right-3 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full text-xs font-black shadow-lg">
                                                💰 Best Price
                                            </div>
                                        )}
                                        <div className="text-4xl mb-3 animate-bounce">{service.logo}</div>
                                        <p className={`text-sm font-black mb-4 ${isCheapest ? 'text-emerald-900' : 'text-slate-700'}`}>
                                            {service.name}
                                        </p>
                                        
                                        <div className="space-y-3">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-600 mb-1">Monthly × 12</p>
                                                <p className="text-2xl font-black text-primary-600">
                                                    {formatCurrency(monthlyAnnual.toFixed(2))}
                                                </p>
                                            </div>
                                            
                                            {yearlyAnnual > 0 && (
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-600 mb-1">Yearly Plan</p>
                                                    <p className="text-2xl font-black text-indigo-600">
                                                        {formatCurrency(yearlyAnnual.toFixed(2))}
                                                    </p>
                                                </div>
                                            )}
                                            
                                            {savings > 0 && (
                                                <div className={`pt-3 border-t-2 ${isCheapest ? 'border-emerald-300' : 'border-slate-300'}`}>
                                                    <p className="text-xs font-semibold text-slate-600 mb-1">Annual Savings</p>
                                                    <div className="text-xl font-black text-emerald-600 flex items-center gap-1">
                                                        <span>💚 {formatCurrency(savings.toFixed(2))}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Total Savings Card */}
                    <div className="mt-12 p-8 bg-gradient-to-r from-primary-600 via-indigo-600 to-purple-600 rounded-3xl text-white shadow-glass-card border-2 border-white/20">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div>
                                <h3 className="text-2xl font-black mb-2">Subscribe Smart</h3>
                                <p className="text-white/90 font-semibold">
                                    Comparing multiple services helps you find the best value for your lifestyle
                                </p>
                            </div>
                            <button className="px-8 py-4 bg-white text-primary-600 rounded-2xl font-black text-lg hover:scale-105 transition-transform duration-300 shadow-lg">
                                Get All Plans
                            </button>
                        </div>
                    </div>
                </section>
            ) : (
                <section className="max-w-7xl mx-auto px-6 sm:px-8 text-center py-32">
                    <div className="inline-block p-12 bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl border-2 border-slate-200">
                        <p className="text-4xl mb-4">👆</p>
                        <h3 className="text-3xl font-black text-slate-900 mb-3">Select services to compare</h3>
                        <p className="text-lg text-slate-600 font-semibold">Pick 2 or more services above to see the detailed comparison</p>
                    </div>
                </section>
            )}
        </div>
    );
};

export default StreamingComparison;
