import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Shield, Sparkles, Rocket, ArrowRight } from 'lucide-react';
import LogoImage from '../assets/image.png';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div id="main-content" className="min-h-screen bg-mesh overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-40 px-6 sm:px-8 text-center">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
                    <div className="absolute top-0 -left-4 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
                    <div className="absolute top-0 -right-4 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob [animation-delay:2000ms]"></div>
                </div>

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-100 to-indigo-100 border border-primary-200 mb-10 animate-fade-in-up shadow-lg">
                        <Sparkles className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-black text-primary-700 uppercase tracking-wider">Welcome to the Future of Saas</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter leading-[1.1] mb-8 animate-fade-in-up">
                        Manage your
                        <br />
                        <span className="gradient-text">Subscription with ease</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-semibold leading-relaxed animate-fade-in-up [animation-delay:100ms] mb-12">
                        The all-in-one platform to track, optimize and scale your digital infrastructure. No more hidden costs, just pure efficiency.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up [animation-delay:200ms]">
                        <button 
                            onClick={() => navigate('/login')}
                            className="btn-primary w-full sm:w-auto px-10 py-5 text-lg flex items-center justify-center gap-3 group"
                        >
                            Get Started
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button 
                            onClick={() => {
                                const el = document.getElementById('features');
                                el?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="bg-white/80 backdrop-blur-md border-2 border-slate-200 text-slate-700 font-black px-10 py-5 rounded-3xl hover:bg-slate-50 transition-all uppercase tracking-widest text-sm shadow-xl"
                        >
                            Learn More
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-32 px-6 sm:px-8 bg-white/50 backdrop-blur-lg">
                <div className="max-w-7xl mx-auto text-center mb-20 px-6 sm:px-8">
                    <span className="text-sm font-black text-primary-600 uppercase tracking-widest block mb-4">Core Features</span>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tight">Everything you need</h2>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="p-10 glass-card rounded-[40px] border border-white hover:shadow-2xl transition-all duration-500 group">
                        <div className="w-16 h-16 bg-primary-100 rounded-3xl flex items-center justify-center text-primary-600 mb-8 group-hover:scale-110 transition-transform">
                            <Zap className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-950 mb-4 uppercase">Lighting Fast</h3>
                        <p className="text-slate-600 font-medium leading-relaxed">
                            Our proprietary edge network ensures your data is synced in real-time across all your devices.
                        </p>
                    </div>

                    <div className="p-10 glass-card rounded-[40px] border border-white hover:shadow-2xl transition-all duration-500 group">
                        <div className="w-16 h-16 bg-indigo-100 rounded-3xl flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 transition-transform">
                            <Shield className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-950 mb-4 uppercase">Unbreakable</h3>
                        <p className="text-slate-600 font-medium leading-relaxed">
                            Enterprise-grade security with 256-bit encryption and multi-factor authentication for every user.
                        </p>
                    </div>

                    <div className="p-10 glass-card rounded-[40px] border border-white hover:shadow-2xl transition-all duration-500 group">
                        <div className="w-16 h-16 bg-violet-100 rounded-3xl flex items-center justify-center text-violet-600 mb-8 group-hover:scale-110 transition-transform">
                            <Rocket className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-black text-slate-950 mb-4 uppercase">Ready to scale</h3>
                        <p className="text-slate-600 font-medium leading-relaxed">
                            From startup to IPO, our infrastructure grows with you. One click migration for all your plans.
                        </p>
                    </div>
                </div>
            </section>

            {/* About App Section */}
            <section className="py-40 px-6 sm:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="relative animate-fade-in-left">
                        <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary-200/50 rounded-full blur-3xl -z-10 animate-pulse"></div>
                        <div className="glass-card p-4 rounded-[60px] border-8 border-white shadow-2xl skew-y-3 transform hover:skew-y-0 transition-transform duration-700">
                             <div className="bg-slate-50 w-full h-[500px] rounded-[50px] overflow-hidden flex items-center justify-center">
                                 <img src={LogoImage} alt="Interactive preview" className="w-4/5 h-4/5 object-contain" />
                             </div>
                        </div>
                    </div>

                    <div className="space-y-10 animate-fade-in-right">
                        <div>
                            <span className="text-sm font-black text-primary-600 uppercase tracking-widest block mb-4">About the App</span>
                            <h2 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tight leading-tight">
                                Transfrom how you manage <br />
                                <span className="gradient-text">subscriptions.</span>
                            </h2>
                        </div>
                        <p className="text-lg text-slate-600 font-medium leading-relaxed">
                            Our platform provides a bird's-eye view of your entire SaaS expenditure. We identify redundant subscriptions, suggest cost-saving alternatives, and automate your billing workflow so you can focus on building your business.
                        </p>
                        <ul className="space-y-6">
                            {[
                                "Consolidated billing for all services",
                                "AI-driven cost optimization engines",
                                "Team-wide permission management",
                                "Real-time usage analytics & alerts"
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-center gap-4">
                                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs font-black">✓</div>
                                    <span className="text-lg font-bold text-slate-800 uppercase tracking-tight">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 sm:px-8 mb-20">
                <div className="max-w-5xl mx-auto glass-card-dark rounded-[60px] p-16 md:p-24 text-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-blob"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-10 tracking-tight uppercase">
                            Ready to take control <br />
                            of your stack?
                        </h2>
                        <button 
                            onClick={() => navigate('/login')}
                            className="bg-white text-slate-950 font-black px-12 py-6 rounded-3xl hover:scale-105 transition-all uppercase tracking-widest shadow-2xl shadow-primary-500/20"
                        >
                            Start your 14-day free trial
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
