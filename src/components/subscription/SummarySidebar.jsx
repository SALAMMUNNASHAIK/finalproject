import React from 'react';
import { Ticket, ArrowRight, ShieldCheck } from 'lucide-react';
import { useSubscription } from '../../context/SubscriptionContext';
import { formatCurrency } from '../../utils/priceCalculator';
import { addOns } from '../../data/plansData';

const SummarySidebar = ({ onConfirm, isProcessing }) => {
    const {
        selectedPlan,
        billingCycle,
        selectedAddOnIDs,
        couponCode,
        setCouponCode,
        priceDetails
    } = useSubscription();

    const handleCouponChange = (e) => setCouponCode(e.target.value);

    if (!selectedPlan) return null;

    return (
        <div className="glass-card sticky top-24 p-6 rounded-3xl border-slate-200">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                Order Summary
            </h3>

            <div className="space-y-4 mb-6 pb-6 border-b border-slate-100">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="font-bold text-slate-800">{selectedPlan.name} Plan</p>
                        <p className="text-xs text-slate-500 capitalize">{billingCycle} Billing</p>
                    </div>
                    <p className="font-bold text-slate-900">{formatCurrency(priceDetails.basePrice)}</p>
                </div>

                {selectedAddOnIDs.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Add-ons</p>
                        {selectedAddOnIDs.map(id => {
                            const item = addOns.find(a => a.id === id);
                            return (
                                <div key={id} className="flex justify-between text-sm">
                                    <span className="text-slate-600">{item.name}</span>
                                    <span className="text-slate-800 font-medium tracking-tight">
                                        +{formatCurrency(billingCycle === 'yearly' ? item.price * 10 : item.price)}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <div className="mb-6">
                <label htmlFor="coupon" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Coupon Code
                </label>
                <div className="relative">
                    <input
                        id="coupon"
                        type="text"
                        className="input-field pr-10"
                        placeholder="e.g. SAVE20"
                        value={couponCode}
                        onChange={handleCouponChange}
                    />
                    <Ticket className="absolute right-3 top-2.5 w-5 h-5 text-slate-400" />
                </div>
                {priceDetails.discount > 0 && (
                    <p className="text-emerald-600 text-xs font-bold mt-2 animate-fade-in flex items-center">
                        <ShieldCheck className="w-3 h-3 mr-1" />
                        Applied: -{formatCurrency(priceDetails.discount)}
                    </p>
                )}
            </div>

            <div className="space-y-3 mb-8">
                <div className="flex justify-between text-slate-500 text-sm">
                    <span>Subtotal</span>
                    <span>{formatCurrency(priceDetails.basePrice + priceDetails.addOnTotal - priceDetails.discount)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-sm">
                    <span>Tax (15%)</span>
                    <span>{formatCurrency(priceDetails.tax)}</span>
                </div>
                <div className="flex justify-between text-slate-900 text-lg font-extrabold pt-2 border-t border-slate-100">
                    <span>Total</span>
                    <span className="text-primary-600">{formatCurrency(priceDetails.totalPrice)}</span>
                </div>
            </div>

            <button
                onClick={onConfirm}
                disabled={isProcessing}
                className="btn-primary w-full flex items-center justify-center space-x-2 py-4 disabled:opacity-50 disabled:scale-100"
            >
                <span>{isProcessing ? 'Processing...' : 'Confirm Subscription'}</span>
                {!isProcessing && <ArrowRight className="w-5 h-5" />}
            </button>

            <p className="mt-4 text-center text-xs text-slate-400">
                30-day money-back guarantee. Cancel anytime.
            </p>
        </div>
    );
};

export default React.memo(SummarySidebar);
