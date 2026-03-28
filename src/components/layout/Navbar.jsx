import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CreditCard, Layers, BarChart3 } from 'lucide-react';
import { useSubscription } from '../../context/SubscriptionContext';
import LogoImage from '../../assets/image.png';

const Navbar = () => {
    const location = useLocation();
    const { subscriptionStatus, user, logout } = useSubscription();
    const navigate = useNavigate();

    const navLinks = [
        { path: '/', label: 'Home', icon: Layers },
        { path: '/plans', label: 'Pricing', icon: CreditCard },
        { path: '/compare', label: 'Compare', icon: BarChart3 },
        { path: '/subscription', label: 'Dashboard', icon: LayoutDashboard },
    ];

    return (
        <nav className="sticky top-0 z-40 w-full bg-white/70 backdrop-blur-lg border-b border-slate-200" role="navigation" aria-label="Primary">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:bg-primary-600 focus:text-white px-3 py-2">Skip to content</a>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <img src={LogoImage} alt="Logo" className="w-10 h-10 rounded-xl border-2 border-primary-500 p-1 object-contain" />
                            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-indigo-600">
                                SmartSub
                            </span>
                        </Link>
                    </div>

                    <div className="hidden sm:flex sm:items-center sm:space-x-8">
                        {navLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative flex items-center space-x-2 px-3 py-2 text-sm font-bold tracking-tight transition-all duration-300 ${isActive
                                            ? 'text-primary-600'
                                            : 'text-slate-500 hover:text-slate-900 group'
                                        }`}
                                    aria-current={isActive ? 'page' : undefined}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                                    <span>{link.label}</span>
                                    {isActive && (
                                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-600 rounded-full animate-fade-in"></span>
                                    )}
                                </Link>
                            );
                        })}

                        {subscriptionStatus === 'active' && (
                            <div className="flex items-center space-x-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                <span>ACTIVE PRO</span>
                            </div>
                        )}

                        {/* auth links */}
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-sm text-slate-700">Hi, {user.email}</span>
                                <button
                                    onClick={() => { logout(); navigate('/'); }}
                                    className="text-sm font-bold text-red-600 hover:text-red-800"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="text-sm font-bold text-primary-600 hover:text-primary-800"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
