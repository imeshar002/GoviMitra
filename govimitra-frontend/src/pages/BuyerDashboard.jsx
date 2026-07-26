import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contractApi, insuranceApi, ratingApi } from '../api/endpoints';
import { useAuth } from '../context/useAuth';
import StatusBadge from '../components/StatusBadge';
import './Dashboard.css';

function ConfirmDialog({ message, onConfirm, onCancel }) {
    return (
        <div className="dialog-overlay">
            <div className="dialog-box">
                <p className="dialog-box__icon">⚠️</p>
                <p className="dialog-box__msg">{message}</p>
                <div className="dialog-box__actions">
                    <button className="btn btn--danger" onClick={onConfirm}>Yes, I understand</button>
                    <button className="btn btn--ghost" onClick={onCancel}>Cancel</button>
                </div>
            </div>
        </div>
    );
}

function RatingModal({ contractId, reviewerUserId, onClose, onSubmitted }) {
    const [score, setScore] = useState(5);
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await ratingApi.submit({ contractId, reviewerUserId, score, comment });
            onSubmitted();
            onClose();
        } catch (err) { setError(err.message); }
    };

    return (
        <div className="dialog-overlay">
            <div className="dialog-box">
                <h3>Rate this farmer</h3>
                {error && <p className="dashboard__error">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <label>Score (1–5)
                        <input type="number" min="1" max="5" value={score}
                            onChange={e => setScore(Number(e.target.value))} required />
                    </label>
                    <label>Comment (optional)
                        <textarea value={comment} onChange={e => setComment(e.target.value)} rows={3}
                            placeholder="Describe your experience with this farmer…" />
                    </label>
                    <div className="dialog-box__actions">
                        <button type="submit" className="btn btn--primary">Submit rating</button>
                        <button type="button" className="btn btn--ghost" onClick={onClose}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function BuyerDashboard() {
    const { user } = useAuth();
    const [contracts, setContracts] = useState([]);
    const [claims, setClaims] = useState({});
    const [loading, setLoading] = useState(true);
    const [actionError, setActionError] = useState('');
    const [confirmAction, setConfirmAction] = useState(null);
    const [ratingModal, setRatingModal] = useState(null);

    const loadData = () => {
        contractApi.getForBuyer(user.id)
            .then(res => {
                setContracts(res.data);
                res.data
                    .filter(c => c.contractStatus === 'FORCE_MAJEURE')
                    .forEach(c => {
                        insuranceApi.getClaim(c.id)
                            .then(r => setClaims(prev => ({ ...prev, [c.id]: r.data })))
                            .catch(() => {});
                    });
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadData(); }, []);
    const handleConfirmDelivery = (contractId) => {
        setConfirmAction({
            message: 'Confirm that you have received the crop and are satisfied with the delivery. This will mark the contract as DELIVERED and enable ratings.',
            onConfirm: async () => {
                setConfirmAction(null);
                try {
                    await contractApi.confirmDelivery(contractId);
                    loadData();
                } catch (err) { setActionError(err.message); }
            }
        });
    };

    const handleForceMajeure = (contractId) => {
        setConfirmAction({
            message: '⚠️ Declaring Force Majeure will end this contract and generate an insurance claim document. This cannot be undone. Proceed?',
            onConfirm: async () => {
                setConfirmAction(null);
                try {
                    await contractApi.triggerForceMajeure(contractId);
                    loadData();
                } catch (err) { setActionError(err.message); }
            }
        });
    };

    if (loading) return <div className="dashboard" style={{ paddingTop: '2rem' }}><p>Loading buyer dashboard…</p></div>;

    const pendingOffersCount = contracts.filter(c => c.contractStatus === 'PENDING').length;
    const signedContractsCount = contracts.filter(c => c.contractStatus === 'SIGNED').length;
    const deliveredCount = contracts.filter(c => c.contractStatus === 'DELIVERED').length;

    return (
        <div className="sensor-page">
            <div className="dashboard-page-bg dashboard-page-bg--buyer">
            </div>

            {confirmAction && (
                <ConfirmDialog message={confirmAction.message}
                    onConfirm={confirmAction.onConfirm}
                    onCancel={() => setConfirmAction(null)} />
            )}
            {ratingModal && (
                <RatingModal
                    contractId={ratingModal.contractId}
                    reviewerUserId={user.id}
                    onClose={() => setRatingModal(null)}
                    onSubmitted={loadData} />
            )}

            
            <section className="sensor-hero">
                <span className="sensor-hero__eyebrow">
                    <span className="live-pulse" /> Buyer Portal
                </span>
                <h1 style={{ color: '#ffffff', textShadow: '0 4px 20px rgba(0,0,0,0.8)', fontSize: '2.4rem' }}>
                    Welcome, {user?.organizationName || user?.name}
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.95)' }}>
                    Track your forward crop contract offers, deliveries, and farmer partnerships
                </p>

                
                <div className="sensor-stats-bar" style={{ marginTop: '1.5rem' }}>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Total Offers</h4>
                            <p>{pendingOffersCount + signedContractsCount + deliveredCount}</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Pending Farmer Approval</h4>
                            <p style={{ color: '#ffca28' }}>{pendingOffersCount}</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Active Signed Contracts</h4>
                            <p style={{ color: '#66bb6a' }}>{signedContractsCount}</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Completed Deliveries</h4>
                            <p style={{ color: '#42a5f5' }}>{deliveredCount}</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="marketplace-page">
                
                {!user.verified && (
                    <div className="dashboard__banner dashboard__banner--warning">
                        <strong>Account Pending Verification</strong>
                        <p>Your account is awaiting approval from an Agriculture Officer. You can view the marketplace but cannot make contract offers until verified.</p>
                    </div>
                )}

                {actionError && <p className="dashboard__error">{actionError}</p>}

                
                <section className="dashboard__section">
                    <div className="dashboard__section-head">
                        <h1>My Contract Offers</h1>
                    </div>

                    {contracts.length === 0 ? (
                        <p className="dashboard__empty">No contract offers made yet — visit the <Link to="/marketplace" className="link">Marketplace</Link> to browse crops and make offers.</p>
                    ) : (
                        <div className="contract-horizontal-list">
                            {contracts.map(c => {
                                const crop = c.cropListing || {};
                                const farmer = c.farmer || {};
                                const estimatedTotal = c.agreedPricePerKg && crop.expectedYieldKg ? (c.agreedPricePerKg * crop.expectedYieldKg).toFixed(2) : null;

                                return (
                                    <article className="contract-card-horizontal" key={c.id}>
                                        
                                        <div className="contract-card-horizontal__left">
                                            <div>
                                                <h3 className="contract-card-horizontal__crop-name">
                                                    🌾 {crop.cropName || 'Crop Listing'}
                                                </h3>
                                                {c.contractDocumentNumber && (
                                                    <span className="contract-card-horizontal__docnum">
                                                        #{c.contractDocumentNumber}
                                                    </span>
                                                )}
                                                <div className="contract-card-horizontal__farmer">
                                                    Farmer: <Link to={`/profile/farmer/${farmer.id}`} className="link">{farmer.name}</Link>
                                                    {farmer.district && <span> · {farmer.district}</span>}
                                                </div>
                                            </div>
                                            <div>
                                                <span className={`badge ${crop.cropType === 'POST_HARVEST' ? 'badge--blue' : 'badge--green'}`}>
                                                    {crop.cropType === 'POST_HARVEST' ? 'Post-harvest' : 'Pre-harvest'}
                                                </span>
                                            </div>
                                        </div>

                                        
                                        <div className="contract-card-horizontal__center">
                                            <dl className="contract-crop-grid">
                                                <div>
                                                    <dt>Agreed Price</dt>
                                                    <dd>Rs. {c.agreedPricePerKg?.toFixed(2)}/kg</dd>
                                                </div>
                                                <div>
                                                    <dt>Expected Yield</dt>
                                                    <dd>{crop.expectedYieldKg ? `${crop.expectedYieldKg} kg` : 'N/A'}</dd>
                                                </div>
                                                <div>
                                                    <dt>Est. Contract Value</dt>
                                                    <dd>{estimatedTotal ? `Rs. ${Number(estimatedTotal).toLocaleString()}` : 'N/A'}</dd>
                                                </div>
                                                <div>
                                                    <dt>Harvest Date</dt>
                                                    <dd>{crop.harvestDate || 'N/A'}</dd>
                                                </div>
                                            </dl>

                                            {c.contractStatus === 'FORCE_MAJEURE' && claims[c.id] && (
                                                <div style={{ background: 'rgba(229,57,53,0.12)', border: '1px solid rgba(229,57,53,0.3)', borderRadius: '8px', padding: '0.6rem 0.8rem', marginTop: '0.4rem' }}>
                                                    <span style={{ color: '#ef9a9a', fontSize: '0.82rem', fontWeight: 600 }}>
                                                        Insurance Payout: Rs. {claims[c.id].payoutAmount?.toFixed(2)}
                                                    </span>
                                                    {claims[c.id].claimDocumentPath && (
                                                        <a className="btn btn--small btn--ghost" 
                                                            href={`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'}${claims[c.id].claimDocumentPath}`} 
                                                            target="_blank" rel="noreferrer">
                                                                View Claim
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        
                                        <div className="contract-card-horizontal__right">
                                            <StatusBadge status={c.contractStatus} />
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%', alignItems: 'flex-end' }}>
                                                {c.contractStatus === 'SIGNED' && (
                                                    <>
                                                        <button className="btn btn--small btn--primary" style={{ width: '100%' }}
                                                            onClick={() => handleConfirmDelivery(c.id)}>
                                                             Confirm Delivery
                                                        </button>
                                                        <button className="btn btn--small btn--danger" style={{ width: '100%' }}
                                                            onClick={() => handleForceMajeure(c.id)}>
                                                             Force Majeure
                                                        </button>
                                                    </>
                                                )}
                                                {c.contractStatus === 'DELIVERED' && (
                                                    <button className="btn btn--small btn--secondary" style={{ width: '100%' }}
                                                        onClick={() => setRatingModal({ contractId: c.id })}>
                                                        ⭐ Rate Farmer
                                                    </button>
                                                )}
                                                {c.contractDocumentPath && (
                                                    <a className="btn btn--ghost btn--small" 
                                                        href={`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'}${c.contractDocumentPath}`} 
                                                        target="_blank" rel="noreferrer">
                                                            Contract PDF
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
