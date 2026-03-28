import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="text-xl font-bold text-slate-900">SubSmart</Link>
                        <p className="mt-4 text-slate-500 max-w-xs">
                            Next-generation subscription management for modern digital teams.
                            Simplify your billing and scale with confidence.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Product</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/plans" className="text-slate-500 hover:text-primary-600 transition-colors">Pricing</Link></li>
                            <li><Link to="/" className="text-slate-500 hover:text-primary-600 transition-colors">Features</Link></li>
                            <li><Link to="/compare" className="text-slate-500 hover:text-primary-600 transition-colors">Compare</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider">Company</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/" className="text-slate-500 hover:text-primary-600 transition-colors">About</Link></li>
                            <li><Link to="/subscription" className="text-slate-500 hover:text-primary-600 transition-colors">Dashboard</Link></li>
                            <li><Link to="/login" className="text-slate-500 hover:text-primary-600 transition-colors">Sign In</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-400 text-sm">
                        © 2026 SubSmart Inc. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="#" className="text-slate-400 hover:text-slate-500">Privacy Policy</Link>
                        <Link to="#" className="text-slate-400 hover:text-slate-500">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
