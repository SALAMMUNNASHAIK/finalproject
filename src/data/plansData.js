export const plans = [
    {
        id: 'basic',
        name: 'Basic',
        description: 'Perfect for individuals and small projects getting started.',
        monthlyPrice: 19,
        yearlyPrice: 180,
        features: ['Up to 3 Projects', 'Basic Analytics', 'Community Support', '1GB Storage'],
        notIncluded: ['Custom Domains', 'Priority Support', 'Advanced Security', 'Team Collaboration'],
        popular: false,
        color: 'blue'
    },
    {
        id: 'pro',
        name: 'Professional',
        description: 'Advanced tools for growing teams and serious creators.',
        monthlyPrice: 49,
        yearlyPrice: 470,
        features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', '10GB Storage', 'Custom Domains'],
        notIncluded: ['Advanced Security', 'Team Collaboration'],
        popular: true,
        color: 'indigo'
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        description: 'The ultimate power for large-scale operations and security.',
        monthlyPrice: 99,
        yearlyPrice: 950,
        features: ['Everything in Pro', 'Unlimited Storage', '24/7 Dedicated Support', 'Custom Contracts', 'Advanced Security', 'Team Collaboration'],
        notIncluded: [],
        popular: false,
        color: 'purple'
    }
];

export const addOns = [
    { id: 'storage', name: 'Extra 10GB Storage', price: 10 },
    { id: 'security', name: 'Advanced Security Pack', price: 15 },
    { id: 'support', name: '24/7 Priority Support', price: 25 },
];

export const coupons = {
    'SAVE20': 0.2,
    'STUDENT': 0.5,
    'WELCOME': 0.1,
};
