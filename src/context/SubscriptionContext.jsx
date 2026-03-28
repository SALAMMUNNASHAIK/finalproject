/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { plans, addOns, coupons } from '../data/plansData';
import { calculatePriceBreakdown } from '../utils/priceCalculator';

const SubscriptionContext = createContext();

export const SubscriptionProvider = ({ children }) => {
    const [selectedPlanID, setSelectedPlanID] = useState(null);
    const [selectedAddOnIDs, setSelectedAddOnIDs] = useState([]);
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [couponCode, setCouponCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [subscriptionStatus, setSubscriptionStatus] = useState(null);
    const [activeSubscription, setActiveSubscription] = useState(null);
    // simple auth state for login page
    const [user, setUser] = useState(null);

    const selectedPlan = useMemo(() =>
        plans.find(p => p.id === selectedPlanID) || null
        , [selectedPlanID]);

    const discountRate = useMemo(() =>
        coupons[couponCode.toUpperCase()] || 0
        , [couponCode]);

    const priceDetails = useMemo(() => {
        return calculatePriceBreakdown(
            selectedPlan,
            billingCycle,
            selectedAddOnIDs,
            addOns,
            discountRate
        );
    }, [selectedPlan, billingCycle, selectedAddOnIDs, discountRate]);

    const toggleAddOn = useCallback((id) => {
        setSelectedAddOnIDs(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        );
    }, []);

    const clearState = useCallback(() => {
        setSelectedPlanID(null);
        setSelectedAddOnIDs([]);
        setBillingCycle('monthly');
        setCouponCode('');
        setError(null);
    }, []);

    const simulateSubscription = async () => {
        if (!selectedPlanID) {
            setError('Please select a plan first.');
            return;
        }

        setLoading(true);
        setError(null);

        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const success = Math.random() > 0.05;

                if (success) {
                    const newSub = {
                        id: `SUB-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
                        plan: selectedPlan,
                        billingCycle,
                        addOns: selectedAddOnIDs.map(id => addOns.find(a => a.id === id)),
                        startDate: new Date().toISOString(),
                        priceDetails
                    };
                    setActiveSubscription(newSub);
                    setSubscriptionStatus('active');
                    setLoading(false);
                    resolve(newSub);
                } else {
                    setLoading(false);
                    setError('Payment processing failed. Please try again.');
                    reject('Payment failed');
                }
            }, 2000);
        });
    };

    const cancelSubscription = () => {
        setActiveSubscription(null);
        setSubscriptionStatus(null);
        clearState();
    };

    // authentication helpers
    const login = useCallback((email, password) => {
        // in a real app you'd verify credentials; here we just keep the email
        setUser({ email, password });
    }, []);

    const logout = useCallback(() => {
        setUser(null);
        // optionally clear subscription data on logout
        clearState();
    }, [clearState]);

    const value = {
        selectedPlanID,
        setSelectedPlanID,
        billingCycle,
        setBillingCycle,
        selectedAddOnIDs,
        couponCode,
        setCouponCode,
        loading,
        setLoading,
        error,
        setError,
        subscriptionStatus,
        activeSubscription,
        selectedPlan,
        priceDetails,
        discountRate,
        toggleAddOn,
        simulateSubscription,
        cancelSubscription,
        clearState,
        // auth exports
        user,
        login,
        logout
    };

    return (
        <SubscriptionContext.Provider value={value}>
            {children}
        </SubscriptionContext.Provider>
    );
};

export const useSubscription = () => {
    const context = useContext(SubscriptionContext);
    if (!context) {
        throw new Error('useSubscription must be used within a SubscriptionProvider');
    }
    return context;
};
