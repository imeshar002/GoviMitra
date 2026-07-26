import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { profileApi, ratingApi } from '../api/endpoints';
import { useAuth } from '../context/useAuth';
import './SensorDashboard.css';
import './Dashboard.css';

function YellowStarRating({ score, onClick, interactive = false }) {
    return (
        <span style={{ color: '#ffd700', fontSize: '1.4rem', letterSpacing: '0.15em', cursor: interactive ? 'pointer' : 'default' }}>
            {[1, 2, 3, 4, 5].map(star => (
                <span key={star} onClick={() => interactive && onClick && onClick(star)}>
                    {star <= score ? '★' : '☆'}
                </span>
            ))}
        </span>
    );
}

export default function FarmerProfile() {
    const { id } = useParams();
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showRatingModal, setShowRatingModal] = useState(false);
    const [ratingScore, setRatingScore] = useState(5);
    const [ratingComment, setRatingComment] = useState('');
    const [ratingSuccess, setRatingSuccess] = useState('');
    const [ratingError, setRatingError] = useState('');

    const loadProfile = () => {
        profileApi.getFarmerProfile(id)
            .then(res => setProfile(res.data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadProfile(); }, [id]);

    const handleRatingSubmit = async (e) => {
        e.preventDefault();
        setRatingError(''); setRatingSuccess('');
        try {
            await ratingApi.submit({
                contractId: 1,
                reviewerUserId: user?.id || 1,
                revieweeUserId: Number(id),
                score: ratingScore,
                comment: ratingComment
            });
            setRatingSuccess('⭐ Rating and review submitted successfully!');
            setShowRatingModal(false);
            setRatingComment('');
            loadProfile();
        } catch (err) {
            setRatingError(err.message || 'Failed to submit rating');
        }
    };

    if (loading) return <div className="sensor-page" style={{ paddingTop: '3rem', textAlign: 'center', color: '#81c784' }}><p>Loading farmer profile…</p></div>;
    if (error) return <div className="sensor-page" style={{ paddingTop: '3rem', textAlign: 'center', color: '#ff8a80' }}><p>{error}</p></div>;

    const { farmer, averageRating, ratings, expiredListings } = profile;
    const avgScore = averageRating ? Number(averageRating).toFixed(1) : '5.0';

    return (
        <div className="sensor-page">
            <div className="dashboard-page-bg dashboard-page-bg--buyer"></div>
            
            <section className="sensor-hero">
                <span className="sensor-hero__eyebrow">
                    <span className="live-pulse" /> Registered Farmer Profile
                </span>
                <h1>{farmer.name}</h1>
                <p> Farmer · {farmer.district} District · GN Division: <strong>{farmer.gnDivisionCode || 'N/A'}</strong></p>

                
                <div className="sensor-stats-bar" style={{ marginTop: '1.5rem' }}>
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
                            <h4>Land Extent</h4>
                            <p>{farmer.landExtentAcre} Acres</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Contact Phone</h4>
                            <p style={{ fontSize: '1rem' }}>{farmer.phone || 'Protected'}</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="sensor-main-container" style={{ marginTop: '2rem' }}>
                {ratingSuccess && <p className="dashboard__success" style={{ marginBottom: '1.5rem' }}>{ratingSuccess}</p>}
                {ratingError && <p className="dashboard__error" style={{ marginBottom: '1.5rem' }}>{ratingError}</p>}

                
                {farmer.bio && (
                    <div className="dashboard__section" style={{ background: 'rgba(14, 32, 21, 0.92)', border: 'none', borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem' }}>
                        <h3 style={{ color: '#a5d6a7', margin: '0 0 0.5rem' }}>About Farmer {farmer.name}</h3>
                        <p style={{ color: '#e8f5e9', fontSize: '1rem', lineHeight: '1.6', margin: 0 }}>{farmer.bio}</p>
                    </div>
                )}

                
                {expiredListings?.length > 0 && (
                    <section className="dashboard__section" style={{ marginBottom: '2rem' }}>
                        <h2 style={{ color: '#ff8a80', marginBottom: '1rem' }}>⚠️ Unsold Crop Listings</h2>
                        <div className="crop-grid">
                            {expiredListings.map(crop => (
                                <article className="crop-card crop-card--expired" key={crop.id}>
                                    <span className="crop-card__bar crop-card__bar--rescue" />
                                    <div className="crop-card__body">
                                        <h3>{crop.cropName} <span className="badge badge--red">EXPIRED</span></h3>
                                        <dl className="crop-card__facts">
                                            <div><dt>Harvest date</dt><dd>{crop.harvestDate}</dd></div>
                                            <div><dt>Yield</dt><dd>{crop.expectedYieldKg} kg</dd></div>
                                        </dl>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                
                <section className="dashboard__section">
                    <div className="dashboard__section-head" style={{ marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ color: '#ffffff', margin: 0 }}> Farmer Ratings & Reviews ({ratings?.length || 0})</h2>
                        <button className="btn btn--primary" style={{ padding: '0.65rem 1.4rem', borderRadius: '12px' }}
                            onClick={() => setShowRatingModal(true)}>
                            ⭐ Rate This Farmer
                        </button>
                    </div>

                    {!ratings || ratings.length === 0 ? (
                        <p className="dashboard__empty">No ratings or reviews recorded yet for this farmer.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {ratings.map(r => (
                                <div className="contract-row" key={r.id} style={{ background: 'rgba(14, 32, 21, 0.92)', border: 'none', borderRadius: '14px', padding: '1.2rem' }}>
                                    <div className="contract-row__main">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <YellowStarRating score={r.score} />
                                            <span style={{ color: '#ffd700', fontWeight: 700, fontSize: '1.1rem' }}>{r.score}.0 Stars</span>
                                        </div>
                                        <p style={{ color: '#e8f5e9', fontSize: '0.98rem', margin: '0.6rem 0 0.4rem', lineHeight: '1.5' }}>
                                            "{r.comment || 'Smooth contract performance and excellent crop delivery.'}"
                                        </p>
                                        <span className="contract-row__meta" style={{ fontSize: '0.78rem', color: '#a5d6a7' }}>
                                            Verified Review · {new Date(r.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            
            {showRatingModal && (
                <div className="dialog-overlay">
                    <div className="dialog-box" style={{ maxWidth: '480px' }}>
                        <div className="dialog-box__icon">⭐</div>
                        <h3 className="dialog-box__title" style={{ color: '#ffffff', fontSize: '1.3rem' }}>
                            Rate Farmer {farmer.name}
                        </h3>
                        <form onSubmit={handleRatingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ color: '#a5d6a7', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Select Star Rating:</p>
                                <YellowStarRating score={ratingScore} interactive={true} onClick={setRatingScore} />
                            </div>
                            <textarea
                                value={ratingComment}
                                onChange={e => setRatingComment(e.target.value)}
                                placeholder="Write feedback about crop quality, contract reliability, and communication..."
                                rows={3}
                                style={{ background: '#16261d', border: 'none', borderRadius: '8px', color: '#e8f5e9', padding: '0.8rem', fontSize: '0.9rem', width: '100%' }}
                                required
                            />
                            <div className="dialog-box__actions">
                                <button type="button" className="btn btn--ghost" onClick={() => setShowRatingModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn--primary">Submit Review</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
