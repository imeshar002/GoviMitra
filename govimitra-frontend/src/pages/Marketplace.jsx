import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { marketApi, contractApi, sensorApi } from '../api/endpoints';
import { useAuth } from '../context/useAuth';
import './Marketplace.css';

function SensorPanel({ readings }) {
    if (!readings.length) return null;
    return (
        <div className="sensor-panel">
            <h3>📡 Area Sensor Readings</h3>
            <div className="sensor-grid">
                {readings.map(r => (
                    <div className="sensor-card" key={r.id}>
                        <strong>{r.gnDivisionCode}</strong>
                        <dl>
                            <div><dt>💧 Humidity</dt><dd>{r.humidity}%</dd></div>
                            <div><dt>🌱 Soil Moisture</dt><dd>{r.soilMoisture}%</dd></div>
                            <div><dt>🌡️ Temperature</dt><dd>{r.temperature}°C</dd></div>
                            <div><dt>🚿 Water Level</dt><dd>{r.waterLevel} cm</dd></div>
                        </dl>
                        {r.notes && <p className="sensor-card__notes">{r.notes}</p>}
                        <small>{new Date(r.recordedAt).toLocaleString()}</small>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Marketplace() {
    const { user } = useAuth();
    const [preHarvest, setPreHarvest] = useState([]);
    const [postHarvest, setPostHarvest] = useState([]);
    const [flash, setFlash] = useState([]);
    const [sensors, setSensors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [offeringCropId, setOfferingCropId] = useState(null);
    const [offerPrice, setOfferPrice] = useState('');
    const [offerError, setOfferError] = useState('');
    const [offerSuccess, setOfferSuccess] = useState('');
    const [activeTab, setActiveTab] = useState('pre');
    const [pendingConfirm, setPendingConfirm] = useState(null);

    const isBuyer = user?.role === 'BUYER';
    const isVerified = user?.verified !== false;
    const canOffer = isBuyer && isVerified;

    useEffect(() => {
        Promise.all([
            marketApi.getPreHarvestCrops(),
            marketApi.getHarvestedCrops(),
            marketApi.getFlashSaleCrops(),
            sensorApi.getAllLatest()
        ])
            .then(([pre, post, fl, sens]) => {
                setPreHarvest(pre.data);
                setPostHarvest(post.data);
                setFlash(fl.data);
                setSensors(sens.data);
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const doSubmitOffer = async (crop) => {
        setOfferError(''); setOfferSuccess('');
        try {
            await contractApi.create({
                farmerId: crop.farmer.id,
                buyerId: user.id,
                cropListingId: crop.id,
                agreedPricePerKg: Number(offerPrice),
            });
            setOfferingCropId(null);
            setOfferSuccess(`Offer sent for ${crop.cropName}! The farmer will be notified.`);
        } catch (err) { setOfferError(err.message); }
    };

    const handleFormSubmit = (e, crop) => {
        e.preventDefault();
        setPendingConfirm({ crop, price: offerPrice });
    };

    const renderCropCard = (crop, isFlash = false) => {
        const flashPrice = isFlash ? (crop.targetPricePerKg * 0.60).toFixed(2) : null;
        return (
            <article className="crop-card" key={crop.id}>
                <span className={`crop-card__bar ${isFlash ? 'crop-card__bar--rescue' : ''}`} />
                <div className="crop-card__body">
                    {isFlash && <span className="badge badge--red">⚡ Flash Sale — 40% OFF</span>}
                    <h3>{crop.cropName}</h3>
                    <p className="crop-card__farmer">
                        <Link to={`/profile/farmer/${crop.farmer?.id}`} className="link">
                            {crop.farmer?.name}
                        </Link> · {crop.farmer?.district}
                    </p>

                    {crop.description && <p className="crop-card__desc">{crop.description}</p>}
                    <dl className="crop-card__facts">
                        <div>
                            <dt>Price</dt>
                            <dd className="mono">
                                {isFlash
                                    ? <><s>Rs. {crop.targetPricePerKg?.toFixed(2)}</s> → <strong>Rs. {flashPrice}</strong>/kg</>
                                    : `Rs. ${crop.targetPricePerKg?.toFixed(2)}/kg`}
                            </dd>
                        </div>
                        <div><dt>Yield</dt><dd className="mono">{crop.expectedYieldKg} kg</dd></div>
                        <div><dt>Harvest date</dt><dd className="mono">{crop.harvestDate}</dd></div>
                    </dl>

                    
                    {canOffer && (
                        offeringCropId === crop.id ? (
                            <form className="listing-form" style={{ marginTop: '1rem' }}
                                onSubmit={e => handleFormSubmit(e, crop)}>
                                {offerError && <p className="dashboard__error">{offerError}</p>}
                                <label>Your offer price (Rs./kg)
                                    <input type="number" min="1" step="0.01" value={offerPrice}
                                        onChange={e => setOfferPrice(e.target.value)} required />
                                </label>
                                <div style={{ display: 'flex', gap: '.6rem', marginTop: '0.6rem' }}>
                                    <button type="submit" className="btn btn--primary btn--small">Send offer</button>
                                    <button type="button" className="btn btn--ghost btn--small"
                                        onClick={() => setOfferingCropId(null)}>Cancel</button>
                                </div>
                            </form>
                        ) : (
                            <button className="btn btn--primary btn--small" style={{ marginTop: '1rem' }}
                                onClick={() => { setOfferingCropId(crop.id); setOfferPrice(String(crop.targetPricePerKg)); }}>
                                Make offer
                            </button>
                        )
                    )}
                    {isBuyer && !isVerified && (
                        <p className="crop-card__desc" style={{ color: '#e57373', marginTop: '.8rem' }}>
                            ⏳ Verify your account to make offers
                        </p>
                    )}
                </div>
            </article>
        );
    };

    return (
        <>
            
            {pendingConfirm && (
                <div className="dialog-overlay" style={{ zIndex: 1000 }}>
                    <div className="dialog-box" style={{ border: '2px solid #e53935', background: '#180a0a', maxWidth: '460px' }}>
                        <p className="dialog-box__icon" style={{ fontSize: '3rem', margin: '0 0 0.5rem', color: '#ff5252' }}>⚠️</p>
                        <h3 style={{ color: '#ff8a80', margin: '0 0 0.8rem', fontSize: '1.3rem', fontWeight: 'bold' }}>Irreversible Contract Offer</h3>
                        <p className="dialog-box__msg" style={{ color: '#ffebee', fontSize: '0.98rem', lineHeight: '1.6' }}>
                            You are sending an offer of <strong>Rs. {pendingConfirm.price}/kg</strong> for <strong>{pendingConfirm.crop.cropName}</strong>.
                            <br/><br/>
                            <span style={{ color: '#ff8a80', fontWeight: '700' }}>
                                Warning: Once the farmer accepts and signs this contract, it CANNOT be cancelled, reverted, or undone under any circumstances.
                            </span>
                        </p>
                        <div className="dialog-box__actions" style={{ marginTop: '1.5rem', display: 'flex', gap: '0.8rem', justifyContent: 'center' }}>
                            <button
                                className="btn btn--danger"
                                style={{ background: '#e53935', padding: '0.65rem 1.4rem', fontWeight: 'bold', border: 'none', borderRadius: '8px', color: '#fff', cursor: 'pointer' }}
                                onClick={() => {
                                    const targetCrop = pendingConfirm.crop;
                                    setPendingConfirm(null);
                                    doSubmitOffer(targetCrop);
                                }}
                            >
                                Confirm & Send Offer
                            </button>
                            <button
                                className="btn btn--ghost"
                                style={{ padding: '0.65rem 1.2rem', cursor: 'pointer' }}
                                onClick={() => setPendingConfirm(null)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="marketplace">
                <section className="marketplace__hero">
                    <video className="hero-video" autoPlay loop muted playsInline>
                        <source src="/videos/hero-background.mp4" type="video/mp4" />
                    </video>
                    <span className="marketplace__eyebrow">GoviMitra Marketplace</span>
                    <h1>Sri Lanka's Agricultural Forward Contract Platform</h1>
                    <p>Browse pre-harvest contracts, freshly harvested crops, and flash deals — all in one place.</p>
                </section>

                {loading && <p className="marketplace__status">Loading listings…</p>}
                {error && <p className="marketplace__status marketplace__status--error">{error}</p>}
                {offerSuccess && <p className="marketplace__status marketplace__status--success">{offerSuccess}</p>}

                {/* Sensor readings panel — visible to everyone */}
                <SensorPanel readings={sensors} />

                {/* Tabs */}
                <div className="marketplace__tabs">
                    <button className={`marketplace__tab ${activeTab === 'flash' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('flash')}>
                        Flash Sale ({flash.length})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'pre' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('pre')}>
                        Pre-harvest ({preHarvest.length})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'post' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('post')}>
                        Harvested crops ({postHarvest.length})
                    </button>
                </div>

                <div className="crop-grid">
                    {activeTab === 'flash' && (
                        flash.length === 0
                            ? <p className="marketplace__status">No flash sale listings right now.</p>
                            : flash.map(c => renderCropCard(c, true))
                    )}
                    {activeTab === 'pre' && (
                        preHarvest.length === 0
                            ? <p className="marketplace__status">No pre-harvest listings right now.</p>
                            : preHarvest.map(c => renderCropCard(c, false))
                    )}
                    {activeTab === 'post' && (
                        postHarvest.length === 0
                            ? <p className="marketplace__status">No harvested crops available right now.</p>
                            : postHarvest.map(c => renderCropCard(c, false))
                    )}
                </div>
            </div>
        </>
    );
}
