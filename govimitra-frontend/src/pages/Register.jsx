import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/endpoints';
import './AuthForm.css';

const initialFarmerFields = { district: '', landExtentAcre: '' };
const initialBuyerFields = { companyRegNumber: '', organizationName: '' };

export default function Register() {
    const [role, setRole] = useState('FARMER');
    const [shared, setShared] = useState({ name: '', email: '', password: '' });
    const [farmerFields, setFarmerFields] = useState(initialFarmerFields);
    const [buyerFields, setBuyerFields] = useState(initialBuyerFields);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            if (role === 'FARMER') {
                await authApi.registerFarmer({
                    ...shared,
                    district: farmerFields.district,
                    landExtentAcre: Number(farmerFields.landExtentAcre),
                });
            } else {
                await authApi.registerBuyer({ ...shared, ...buyerFields });
            }
            setSuccess(true);
            setTimeout(() => navigate('/login'), 1200);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <span className="auth-card__eyebrow">Create account</span>
                <h1>Join GoviMitra</h1>

                <div className="auth-card__roletabs">
                    <button
                        type="button"
                        className={role === 'FARMER' ? 'is-active' : ''}
                        onClick={() => setRole('FARMER')}
                    >
                        Farmer
                    </button>
                    <button
                        type="button"
                        className={role === 'BUYER' ? 'is-active' : ''}
                        onClick={() => setRole('BUYER')}
                    >
                        Buyer
                    </button>
                </div>

                {error && <p className="auth-card__error">{error}</p>}
                {success && <p className="auth-card__success">Account created — redirecting to sign in…</p>}

                <label>
                    Full name
                    <input
                        value={shared.name}
                        onChange={(e) => setShared({ ...shared, name: e.target.value })}
                        required
                    />
                </label>

                <label>
                    Email
                    <input
                        type="email"
                        value={shared.email}
                        onChange={(e) => setShared({ ...shared, email: e.target.value })}
                        required
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        value={shared.password}
                        onChange={(e) => setShared({ ...shared, password: e.target.value })}
                        minLength={6}
                        required
                    />
                </label>

                {role === 'FARMER' ? (
                    <>
                        <label>
                            District
                            <input
                                value={farmerFields.district}
                                onChange={(e) => setFarmerFields({ ...farmerFields, district: e.target.value })}
                                placeholder="e.g. Dambulla"
                                required
                            />
                        </label>
                        <label>
                            Land extent (acres)
                            <input
                                type="number"
                                step="0.1"
                                min="0.1"
                                value={farmerFields.landExtentAcre}
                                onChange={(e) => setFarmerFields({ ...farmerFields, landExtentAcre: e.target.value })}
                                required
                            />
                        </label>
                    </>
                ) : (
                    <>
                        <label>
                            Organization name
                            <input
                                value={buyerFields.organizationName}
                                onChange={(e) => setBuyerFields({ ...buyerFields, organizationName: e.target.value })}
                                placeholder="e.g. Keells PLC"
                                required
                            />
                        </label>
                        <label>
                            Company registration number
                            <input
                                value={buyerFields.companyRegNumber}
                                onChange={(e) => setBuyerFields({ ...buyerFields, companyRegNumber: e.target.value })}
                                required
                            />
                        </label>
                    </>
                )}

                <button type="submit" className="auth-card__submit" disabled={loading}>
                    {loading ? 'Creating account…' : 'Create account'}
                </button>

                <p className="auth-card__switch">
                    Already have an account? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </div>
    );
}
