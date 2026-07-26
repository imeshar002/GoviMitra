import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/endpoints';
import { useAuth } from '../context/useAuth';
import './AuthForm.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const response = await authApi.loginUser({ email, password });
            login(response.data);
            const role = response.data.role;
            navigate(role === 'FARMER' ? '/farmer' : role === 'AGRI_OFFICER' ? '/officer' : '/buyer');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card animate-fade-up">
                <div className="auth-logo">🌾</div>
                <span className="auth-eyebrow">GoviMitra</span>
                <h1 className="auth-title">Welcome</h1>
                <p className="auth-subtitle">Sri Lanka's agricultural contract platform</p>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form" autoComplete="off">
                    <div className="auth-field">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            autoComplete="off"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? <><span className="auth-spinner" /> Signing in…</> : 'Sign in'}
                    </button>
                </form>

                <p className="auth-switch">
                    New to GoviMitra? <Link to="/register" className="auth-link">Create account</Link>
                </p>
            </div>
        </div>
    );
}
