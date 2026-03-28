import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, user } = useSubscription();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (user) {
            navigate('/plans');
        }
    }, [user, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        login(email, password);
        navigate('/plans');
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="mt-1 block w-full border border-slate-300 rounded-md p-2"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="mt-1 block w-full border border-slate-300 rounded-md p-2"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-primary-600 text-white py-2 rounded hover:bg-primary-700"
                >
                    Sign In
                </button>
            </form>
            <p className="text-sm text-center mt-4">
                Don't have an account?{' '}
                <Link to="/" className="text-primary-600 hover:underline">
                    back to home
                </Link>
            </p>
        </div>
    );
};

export default LoginPage;
