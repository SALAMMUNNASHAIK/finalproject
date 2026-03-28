export const calculatePriceBreakdown = (
    plan,
    billingCycle,
    selectedAddOns,
    allAddOnsData,
    discountRate = 0
) => {
    if (!plan) return { basePrice: 0, addOnTotal: 0, discount: 0, tax: 0, totalPrice: 0 };

    const basePrice = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;

    const addOnTotal = selectedAddOns.reduce((total, id) => {
        const addOn = allAddOnsData.find(a => a.id === id);
        const price = addOn ? addOn.price : 0;
        return total + (billingCycle === 'yearly' ? price * 10 : price);
    }, 0);

    const subtotal = basePrice + addOnTotal;
    const discount = subtotal * discountRate;
    const taxableAmount = subtotal - discount;
    const tax = taxableAmount * 0.15;
    const totalPrice = taxableAmount + tax;

    return {
        basePrice,
        addOnTotal,
        discount,
        tax,
        totalPrice
    };
};

// if the entire app should display prices in INR we convert from the stored USD values
const CONVERSION_RATES = {
    USD: 1,
    INR: 82, // approximate conversion rate
};

export const formatCurrency = (amount, currency = 'INR') => {
    // convert underlying amount (assumed USD) to desired currency
    const rate = CONVERSION_RATES[currency] || 1;
    const value = amount * rate;
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
    }).format(value);
};
