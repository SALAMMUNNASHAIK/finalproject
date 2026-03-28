export const streamingServices = [
    {
        id: 'netflix',
        name: 'Netflix',
        category: 'Streaming',
        logo: '🎬',
        plans: [
            {
                tier: 'Standard with Ads',
                monthlyPrice: 6.99,
                yearlyPrice: 83.88,
                features: ['Full HD (1080p)', 'Ad-supported', 'Watch on 1 device', 'Limited downloads'],
            },
            {
                tier: 'Standard',
                monthlyPrice: 15.49,
                yearlyPrice: 185.88,
                features: ['Full HD (1080p)', 'Ad-free', 'Watch on 2 devices', 'Offline downloads'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 22.99,
                yearlyPrice: 275.88,
                features: ['4K + HDR', 'Ad-free', 'Watch on 4 devices', 'Offline downloads', 'Spatial audio'],
            }
        ]
    },
    {
        id: 'amazon-prime',
        name: 'Amazon Prime Video',
        category: 'Streaming',
        logo: '📦',
        plans: [
            {
                tier: 'Prime Video Only',
                monthlyPrice: 14.99,
                yearlyPrice: 139,
                features: ['1080p streaming', 'Watch on 1 device', '7-day free trial', 'Exclusive content'],
            },
            {
                tier: 'Amazon Prime (Full)',
                monthlyPrice: 14.99,
                yearlyPrice: 139,
                features: ['Video + Free Shipping', 'Prime Music', 'Prime Gaming', 'Photos storage', 'Fast shipping'],
            }
        ]
    },
    {
        id: 'disney-plus',
        name: 'Disney+',
        category: 'Streaming',
        logo: '✨',
        plans: [
            {
                tier: 'Standard with Ads',
                monthlyPrice: 7.99,
                yearlyPrice: 79.99,
                features: ['1080p streaming', '2 simultaneous streams', 'Ad-supported', 'Offline downloads'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 13.99,
                yearlyPrice: 139.99,
                features: ['4K streaming', '4 simultaneous streams', 'Ad-free', 'Offline downloads', 'Spatial audio'],
            }
        ]
    },
    {
        id: 'hulu',
        name: 'Hulu',
        category: 'Streaming',
        logo: '📺',
        plans: [
            {
                tier: 'Basic with Ads',
                monthlyPrice: 7.99,
                yearlyPrice: 79.99,
                features: ['Full HD', 'Ad-supported', 'Watch on 1 device', 'Basic content'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 17.99,
                yearlyPrice: 179.99,
                features: ['4K streaming', 'Ad-free', 'Watch on 2 devices', 'Next-day episodes'],
            }
        ]
    },
    {
        id: 'hbo-max',
        name: 'Max (HBO Max)',
        category: 'Streaming',
        logo: '🎭',
        plans: [
            {
                tier: 'Standard with Ads',
                monthlyPrice: 9.99,
                yearlyPrice: 99.99,
                features: ['1080p', 'Ad-supported', '2 simultaneous streams', 'Offline downloads'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 19.99,
                yearlyPrice: 199.99,
                features: ['4K', 'Ad-free', '4 simultaneous streams', 'Offline downloads', 'Early access'],
            }
        ]
    },
    {
        id: 'spotify',
        name: 'Spotify',
        category: 'Music',
        logo: '🎵',
        plans: [
            {
                tier: 'Free',
                monthlyPrice: 0,
                yearlyPrice: 0,
                features: ['Ad-supported', 'Standard audio', 'Offline unavailable', 'Limited skips'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 11.99,
                yearlyPrice: 119.99,
                features: ['Ad-free', 'High-quality audio', 'Offline downloads', 'Unlimited skips'],
            },
            {
                tier: 'Family',
                monthlyPrice: 18.99,
                yearlyPrice: 189.99,
                features: ['6 accounts', 'Ad-free', 'Explicit content block', 'Individual profiles'],
            }
        ]
    },
    {
        id: 'apple-music',
        name: 'Apple Music',
        category: 'Music',
        logo: '🍎',
        plans: [
            {
                tier: 'Individual',
                monthlyPrice: 10.99,
                yearlyPrice: 109.99,
                features: ['Ad-free', 'High-quality audio', 'Offline downloads', '100M songs'],
            },
            {
                tier: 'Family',
                monthlyPrice: 16.99,
                yearlyPrice: 169.99,
                features: ['6 accounts', 'Parental controls', 'Individual library', 'Lyrics & recommendations'],
            }
        ]
    },
    {
        id: 'youtube-premium',
        name: 'YouTube Premium',
        category: 'Streaming',
        logo: '📹',
        plans: [
            {
                tier: 'Premium',
                monthlyPrice: 14.99,
                yearlyPrice: 149.99,
                features: ['Ad-free viewing', 'Offline downloads', 'Background play', 'YouTube Music included'],
            },
            {
                tier: 'Premium Family',
                monthlyPrice: 24.99,
                yearlyPrice: 249.99,
                features: ['Up to 6 accounts', 'Family library', 'Parental controls', 'YouTube Music included'],
            }
        ]
    },
    {
        id: 'paramount',
        name: 'Paramount+',
        category: 'Streaming',
        logo: '⭐',
        plans: [
            {
                tier: 'Essential',
                monthlyPrice: 5.99,
                yearlyPrice: 59.99,
                features: ['Limited ads', '1080p', 'Watch on 1 device', 'Basic content'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 11.99,
                yearlyPrice: 119.99,
                features: ['Ad-free', '4K streaming', '4 simultaneous streams', 'Offline downloads'],
            }
        ]
    },
    {
        id: 'peacock',
        name: 'Peacock',
        category: 'Streaming',
        logo: '🦚',
        plans: [
            {
                tier: 'Free',
                monthlyPrice: 0,
                yearlyPrice: 0,
                features: ['Ads included', 'Limited content', '720p streaming', 'Basic shows'],
            },
            {
                tier: 'Premium',
                monthlyPrice: 6.99,
                yearlyPrice: 69.99,
                features: ['Ad-free option', '4K content', 'Full library access', 'Offline downloads'],
            }
        ]
    },
    {
        id: 'adobe-creative',
        name: 'Adobe Creative Cloud',
        category: 'Software',
        logo: '🎨',
        plans: [
            {
                tier: 'Single App',
                monthlyPrice: 29.99,
                yearlyPrice: 299.99,
                features: ['1 app access', 'Cloud storage (100GB)', 'Mobile apps', 'Tutorial videos'],
            },
            {
                tier: 'All Apps',
                monthlyPrice: 82.49,
                yearlyPrice: 824.90,
                features: ['All 20+ apps', 'Cloud storage (1TB)', 'Portfolio website', 'Stock assets'],
            }
        ]
    },
    {
        id: 'microsoft-365',
        name: 'Microsoft 365',
        category: 'Software',
        logo: '☁️',
        plans: [
            {
                tier: 'Family',
                monthlyPrice: 19.99,
                yearlyPrice: 99.99,
                features: ['Office suite', '1TB OneDrive', '6 accounts', 'Microsoft Defender'],
            }
        ]
    }
];

export const comparisonCategories = {
    'Streaming': streamingServices.filter(s => s.category === 'Streaming'),
    'Music': streamingServices.filter(s => s.category === 'Music'),
    'Software': streamingServices.filter(s => s.category === 'Software'),
};
