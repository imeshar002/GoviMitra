import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { profileApi } from '../api/endpoints';
import './SensorDashboard.css';
import './Dashboard.css';

function YellowStarRating({ score }) {
    const totalStars = 5;
    const filled = Math.min(Math.max(Math.round(score || 0), 0), 5);
    return (
        <span style={{ color: '#ffd700', fontSize: '1.25rem', letterSpacing: '0.1em' }}>
            {'★'.repeat(filled)}{'☆'.repeat(totalStars - filled)}
        </span>
    );
}

export default function BuyerProfile() {
    const { id } = useParams();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        profileApi.getBuyerProfile(id)
            .then(res => setProfile(res.data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="sensor-page" style={{ paddingTop: '3rem', textAlign: 'center', color: '#81c784' }}><p>Loading buyer profile…</p></div>;
    if (error) return <div className="sensor-page" style={{ paddingTop: '3rem', textAlign: 'center', color: '#ff8a80' }}><p>{error}</p></div>;

    const { buyer, averageRating, ratings } = profile;
    const avgScore = averageRating ? Number(averageRating).toFixed(1) : '5.0';

    return (
        <div className="sensor-page">
            <div className="dashboard-page-bg dashboard-page-bg--buyer"></div>
            <section className="sensor-hero">
                <span className="sensor-hero__eyebrow">
                    <span className="live-pulse" /> Commercial Buyer Profile
                </span>
                <h1>{buyer.organizationName || buyer.name}</h1>
                <p> Commercial Buyer · Reg #: <strong>{buyer.companyRegNumber}</strong></p>

                
                <div className="sensor-stats-bar" style={{ marginTop: '1.5rem' }}>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Verification</h4>
                            <p style={{ color: buyer.verified ? '#81c784' : '#ffb74d' }}>
                                {buyer.verified ? '✓ Verified' : ' Pending'}
                            </p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Average Rating</h4>
                            <p style={{ color: '#ffd700' }}>{avgScore} / 5.0</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Total Reviews</h4>
                            <p>{ratings?.length || 0} Reviews</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Contact Representative</h4>
                            <p style={{ fontSize: '1rem' }}>{buyer.name}</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="sensor-main-container" style={{ marginTop: '2rem' }}>
                
                <div className="dashboard__section" style={{ background: 'rgba(14, 32, 21, 0.92)', border: 'none', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem' }}>
                    <h3 style={{ color: '#a5d6a7', margin: '0 0 1rem' }}>Organization Overview & Contact Details</h3>
                    <dl className="contract-crop-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                        <div>
                            <dt>Official Email</dt>
                            <dd style={{ fontFamily: 'var(--font-body)', color: '#ffffff' }}>{buyer.email}</dd>
                        </div>
                        <div>
                            <dt>Phone Number</dt>
                            <dd style={{ fontFamily: 'var(--font-body)', color: '#ffffff' }}>{buyer.phone || 'Protected'}</dd>
                        </div>
                        <div>
                            <dt>Website</dt>
                            <dd style={{ fontFamily: 'var(--font-body)' }}>
                                {buyer.website ? (
                                    <a href={buyer.website} target="_blank" rel="noreferrer" style={{ color: '#90caf9', textDecoration: 'underline' }}>
                                        {buyer.website}
                                    </a>
                                ) : 'N/A'}
                            </dd>
                        </div>
                    </dl>
                    {buyer.bio && (
                        <p style={{ color: '#e8f5e9', fontSize: '0.98rem', lineHeight: '1.6', marginTop: '1.2rem' }}>
                            {buyer.bio}
                        </p>
                    )}
                </div>

                
                <section className="dashboard__section">
                    <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                        <h2 style={{ color: '#ffffff' }}> Farmer Ratings & Reviews ({ratings?.length || 0})</h2>
                    </div>

                    {!ratings || ratings.length === 0 ? (
                        <p className="dashboard__empty">No reviews recorded yet for this buyer.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {ratings.map(r => (
                                <div className="contract-row" key={r.id} style={{ background: 'rgba(14, 32, 21, 0.92)', border: 'none', borderRadius: '14px', padding: '1.2rem' }}>
                                    <div className="contract-row__main">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                            <YellowStarRating score={r.score} />
                                            <span className="contract-row__meta">{new Date(r.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <p style={{ color: '#e8f5e9', fontSize: '0.98rem', margin: '0.6rem 0 0.4rem', lineHeight: '1.5' }}>
                                            "{r.comment || 'Punctual payment and fair contract terms.'}"
                                        </p>
                                        <span className="contract-row__meta" style={{ fontSize: '0.78rem', color: '#a5d6a7' }}>
                                            Verified Farmer Review
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}
