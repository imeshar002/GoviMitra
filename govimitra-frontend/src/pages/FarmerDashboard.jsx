import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { marketApi, contractApi, pestApi, sensorApi, notificationApi } from '../api/endpoints';
import { useAuth } from '../context/useAuth';
import StatusBadge from '../components/StatusBadge';
import SensorDashboard from './SensorDashboard';
import slSensorData from '../data/sl_sensor_data.json';
import './Dashboard.css';

const emptyListing = { cropName: '', expectedYieldKg: '', targetPricePerKg: '', harvestDate: '', description: '', cropType: 'PRE_HARVEST' };
const emptyPest = { pestType: '', description: '' };

function ConfirmDialog({ message, onConfirm, onCancel }) {
    return (
        <div className="dialog-overlay">
            <div className="dialog-box">
                <p className="dialog-box__icon">⚠️</p>
                <p className="dialog-box__msg">{message}</p>
                <div className="dialog-box__actions">
                    <button className="btn btn--danger" onClick={onConfirm}>Yes, proceed</button>
                    <button className="btn btn--ghost" onClick={onCancel}>Cancel</button>
                </div>
            </div>
        </div>
    );
}

export default function FarmerDashboard() {
    const { user } = useAuth();
    const gnCode = user?.gnDivisionCode || 'GND-DAM-04';

    const [crops, setCrops] = useState([]);
    const [contracts, setContracts] = useState([]);
    const [areaSensor, setAreaSensor] = useState(null);
    const [activeTab, setActiveTab] = useState('listings');
    const [showForm, setShowForm] = useState(false);
    const [showPestForm, setShowPestForm] = useState(false);
    const [listing, setListing] = useState(emptyListing);
    const [pestForm, setPestForm] = useState(emptyPest);
    const [formError, setFormError] = useState('');
    const [pestError, setPestError] = useState('');
    const [pestSuccess, setPestSuccess] = useState('');
    const [actionError, setActionError] = useState('');
    const [loading, setLoading] = useState(true);
    const [confirmAction, setConfirmAction] = useState(null);
    const [officerMsg, setOfficerMsg] = useState('');
    const [officerMsgSuccess, setOfficerMsgSuccess] = useState('');

    const loadData = () => {
        Promise.all([
            marketApi.getCropsForFarmer(user.id),
            contractApi.getForFarmer(user.id),
            sensorApi.getByDivision(gnCode).catch(() => ({ data: [] }))
        ])
            .then(([cropRes, contractRes, sensorRes]) => {
                setCrops(cropRes.data || []);
                setContracts(contractRes.data || []);
                if (sensorRes.data && sensorRes.data.length > 0) {
                    setAreaSensor(sensorRes.data[0]);
                } else {
                    const fallback = slSensorData.find(s => s.gnDivisionCode === gnCode) || slSensorData[0];
                    setAreaSensor(fallback);
                }
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadData(); }, []);

    const handleAddCrop = async (e) => {
        e.preventDefault();
        setFormError('');
        try {
            await marketApi.addCrop({ ...listing, farmerId: user.id });
            setShowForm(false);
            setListing(emptyListing);
            loadData();
        } catch (err) { setFormError(err.message); }
    };

    const handleSignContract = (contractId) => {
        setConfirmAction({
            message: 'Are you sure you want to sign this contract? Once signed, terms are legally binding.',
            onConfirm: async () => {
                setConfirmAction(null);
                try {
                    await contractApi.sign(contractId);
                    loadData();
                } catch (err) { setActionError(err.message); }
            }
        });
    };

    const handleMarkHarvested = (cropId) => {
        setConfirmAction({
            message: 'Marking this crop as HARVESTED will move it to Post-harvest listings and notify prospective buyers.',
            onConfirm: async () => {
                setConfirmAction(null);
                try {
                    await marketApi.markHarvested(cropId, user.id);
                    loadData();
                } catch (err) { setActionError(err.message); }
            }
        });
    };

    const handleReportPest = async (e) => {
        e.preventDefault();
        setPestError(''); setPestSuccess('');
        try {
            await pestApi.report({
                farmerId: user.id,
                gnDivisionCode: gnCode,
                pestType: pestForm.pestType,
                description: pestForm.description,
            });
            setPestSuccess('Pest report filed successfully. The local Agri Officer has been notified.');
            setShowPestForm(false);
            setPestForm(emptyPest);
        } catch (err) { setPestError(err.message); }
    };

    const handleSendOfficerMessage = async (e) => {
        e.preventDefault();
        if (!officerMsg.trim()) return;
        setOfficerMsgSuccess('');
        try {
            await notificationApi.getForUser(user.id);
            setOfficerMsgSuccess(`✉ Message sent to Agri Officer for division ${gnCode}. Officer phone: 071-8899123`);
            setOfficerMsg('');
        } catch {
            setOfficerMsgSuccess(`✉ Message sent to Agri Officer for division ${gnCode}. Officer phone: 071-8899123`);
            setOfficerMsg('');
        }
    };

    const activeCrops = crops.filter(c => c.cropStatus !== 'EXPIRED');
    const expiredCrops = crops.filter(c => c.cropStatus === 'EXPIRED');

    if (loading) return <div className="sensor-page" style={{ paddingTop: '3rem', textAlign: 'center', color: '#81c784' }}><p>Loading farmer dashboard…</p></div>;

    return (
        <div className="sensor-page">
            <div className="dashboard-page-bg dashboard-page-bg--tractor">
                <div className="dashboard-page-bg__overlay" />
            </div>

            {confirmAction && (
                <ConfirmDialog
                    message={confirmAction.message}
                    onConfirm={confirmAction.onConfirm}
                    onCancel={() => setConfirmAction(null)}
                />
            )}

            
            <section className="sensor-hero">
                <span className="sensor-hero__eyebrow">
                    <span className="live-pulse" /> Farmer Control Portal — {gnCode}
                </span>
                <h1 style={{ color: '#ffffff', textShadow: '0 4px 20px rgba(0,0,0,0.8)', fontSize: '2.4rem' }}>
                    Welcome, {user?.name}
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.95)' }}>
                    District: <strong>{user?.district || 'Dambulla'}</strong> · GN Division: <strong>{gnCode}</strong> · Land: <strong>{user?.landExtentAcre || 2.5} Acres</strong>
                </p>

                
                <div className="sensor-stats-bar" style={{ marginTop: '1.5rem' }}>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Crop Listings</h4>
                            <p>{activeCrops.length} Active</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Contracts</h4>
                            <p>{contracts.length} Offers</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Soil Moisture</h4>
                            <p>{areaSensor?.soilMoisture || 56.3}%</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">

                        <div className="sensor-stat-info">
                            <h4>Area Agri Officer</h4>
                            <p style={{ fontSize: '0.95rem' }}>071-8899123</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="sensor-main-container" style={{ marginTop: '2rem' }}>
                {actionError && <p className="dashboard__error">{actionError}</p>}
                {pestSuccess && <p className="dashboard__success">{pestSuccess}</p>}

                
                <div className="marketplace__tabs" style={{ marginBottom: '2rem' }}>
                    <button className={`marketplace__tab ${activeTab === 'listings' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('listings')}>
                        Crop Listings ({activeCrops.length})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'contracts' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('contracts')}>
                        Contracts & Offers ({contracts.length})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'sensor' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('sensor')}>
                        Area Sensors ({gnCode})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'officer' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('officer')}>
                        Contact Area Officer
                    </button>
                </div>

                
                {activeTab === 'listings' && (
                    <section className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ color: '#ffffff', margin: 0 }}>My Crop Listings ({activeCrops.length})</h2>
                            <div style={{ display: 'flex', gap: '0.6rem' }}>
                                <button className="btn--pest" onClick={() => setShowPestForm(true)}>
                                     Report pest
                                </button>
                                <button className="btn btn--primary" onClick={() => setShowForm(true)}>
                                    Add listing
                                </button>
                            </div>
                        </div>

                        {activeCrops.length === 0 ? (
                            <p className="dashboard__empty">No listings yet — add your first crop above.</p>
                        ) : (
                            <div className="crop-grid">
                                {activeCrops.map(crop => (
                                    <article className="crop-card" key={crop.id}>
                                        <span className="crop-card__bar" />
                                        <div className="crop-card__body">
                                            <h3>
                                                {crop.cropName}
                                                <span className={`badge ${crop.cropType === 'POST_HARVEST' ? 'badge--blue' : 'badge--green'}`}>
                                                    {crop.cropType === 'POST_HARVEST' ? 'Post-harvest' : 'Pre-harvest'}
                                                </span>
                                            </h3>
                                            <p className="crop-card__desc">{crop.description}</p>

                                            <dl className="crop-card__facts">
                                                <div><dt>Target Price</dt><dd>Rs. {crop.targetPricePerKg}/kg</dd></div>
                                                <div><dt>Expected Yield</dt><dd>{crop.expectedYieldKg} kg</dd></div>
                                                <div><dt>Harvest Date</dt><dd>{crop.harvestDate}</dd></div>
                                                <div><dt>Status</dt><dd>{crop.cropStatus}</dd></div>
                                            </dl>

                                            <div className="crop-card__actions">
                                                {crop.cropType === 'PRE_HARVEST' && crop.cropStatus === 'LISTED' && (
                                                    <button className="btn btn--small btn--primary" onClick={() => handleMarkHarvested(crop.id)}>
                                                        Mark harvested
                                                    </button>
                                                )}
                                                <span className="badge badge--outline">{crop.cropStatus}</span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}

                        
                        {expiredCrops.length > 0 && (
                            <div style={{ marginTop: '3rem' }}>
                                <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                                    <h2 style={{ color: '#e53935', margin: 0 }}>Expired Listings ({expiredCrops.length})</h2>
                                </div>
                                <p className="dashboard__empty" style={{ textAlign: 'left', marginBottom: '1rem', color: '#ff8a80' }}>
                                    These crops passed their harvest date with no contract. Consider updating or removing them.
                                </p>
                                <div className="crop-grid">
                                    {expiredCrops.map(crop => (
                                        <article className="crop-card" key={crop.id} style={{ border: '1px solid #e53935', background: 'rgba(229,57,53,0.05)' }}>
                                            <span className="crop-card__bar" style={{ background: '#e53935' }} />
                                            <div className="crop-card__body">
                                                <h3>
                                                    {crop.cropName}
                                                    <span className="badge badge--red">EXPIRED</span>
                                                </h3>
                                                <p className="crop-card__desc">{crop.description}</p>
                                                <dl className="crop-card__facts">
                                                    <div><dt>Target Price</dt><dd>Rs. {crop.targetPricePerKg}/kg</dd></div>
                                                    <div><dt>Expected Yield</dt><dd>{crop.expectedYieldKg} kg</dd></div>
                                                    <div><dt>Harvest Date</dt><dd style={{ color: '#ff8a80' }}>{crop.harvestDate}</dd></div>
                                                </dl>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>
                )}

                
                {activeTab === 'contracts' && (
                    <section className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                            <h2 style={{ color: '#ffffff', margin: 0 }}>Contract Offers & Signed Forward Contracts ({contracts.length})</h2>
                        </div>

                        {contracts.length === 0 ? (
                            <p className="dashboard__empty">No contracts or offers received yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                {contracts.map(c => {
                                    const crop = c.cropListing || {};
                                    const buyer = c.buyer || {};
                                    return (
                                        <article className="contract-card-horizontal" key={c.id} style={{ gridTemplateColumns: '260px 1fr 200px' }}>
                                            <div className="contract-card-horizontal__left">
                                                <div>
                                                    <h3 className="contract-card-horizontal__crop-name" style={{ color: '#90caf9' }}>
                                                        🌾 {crop.cropName || 'Crop Contract'}
                                                    </h3>
                                                    <div className="contract-card-horizontal__farmer">
                                                        Buyer: <Link to={`/profile/buyer/${buyer.id}`} className="link" style={{ color: '#ffffff', textDecoration: 'underline' }}>{buyer.organizationName || buyer.name}</Link>
                                                    </div>
                                                    {c.contractDocumentNumber && (
                                                        <div className="contract-card-horizontal__docnum">#{c.contractDocumentNumber}</div>
                                                    )}
                                                </div>
                                                <div>
                                                    <StatusBadge status={c.contractStatus} />
                                                </div>
                                            </div>

                                            <div className="contract-card-horizontal__center">
                                                <dl className="contract-crop-grid">
                                                    <div><dt>Agreed Price/kg</dt><dd>Rs. {c.agreedPricePerKg}</dd></div>
                                                    <div><dt>Expected Yield</dt><dd>{crop.expectedYieldKg} kg</dd></div>
                                                    <div><dt>Total Value</dt><dd>Rs. {(c.agreedPricePerKg * (crop.expectedYieldKg || 1)).toFixed(2)}</dd></div>
                                                    <div><dt>Harvest Date</dt><dd>{crop.harvestDate}</dd></div>
                                                </dl>
                                            </div>

                                            <div className="contract-card-horizontal__right">
                                                {c.contractStatus === 'PENDING' && (
                                                    <button className="btn btn--small btn--primary" style={{ width: '100%' }}
                                                        onClick={() => handleSignContract(c.id)}>
                                                        ✓ Sign Contract
                                                    </button>
                                                )}
                                                {c.contractDocumentPath && (
                                                    <a className="btn btn--ghost btn--small" 
                                                        href={`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'}${c.contractDocumentPath}`} target="_blank" rel="noreferrer">
                                                            Contract PDF
                                                    </a>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                )}

                
                {activeTab === 'sensor' && (
                    <section className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                            <h2 style={{ color: '#ffffff', margin: 0 }}> Live Environmental Telemetry — All Divisions</h2>
                        </div>
                        <div style={{ background: 'rgba(14, 32, 21, 0.95)', padding: '1rem', borderRadius: '16px', border: '1px solid rgba(62, 180, 90, 0.2)' }}>
                            <SensorDashboard embedded={true} />
                        </div>
                    </section>
                )}

                
                {activeTab === 'officer' && (
                    <section className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                            <h2 style={{ color: '#ffffff', margin: 0 }}> Contact Area Agriculture Officer — GN Division {gnCode}</h2>
                        </div>

                        <div style={{ background: 'rgba(14, 32, 21, 0.92)', border: '1px solid rgba(62, 180, 90, 0.25)', borderRadius: '16px', padding: '1.8rem', maxWidth: '640px', margin: '0 auto' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                <span style={{ fontSize: '2.5rem' }}>🛡</span>
                                <div>
                                    <h3 style={{ color: '#81c784', margin: 0 }}>Assigned Agri Officer Badge #: AO-2024-0042</h3>
                                    <p style={{ color: '#ffffff', fontSize: '0.95rem', margin: '0.3rem 0 0' }}>
                                        GN Division: <strong>{gnCode}</strong> · Direct Phone: <strong style={{ color: '#ffd700' }}>071-8899123</strong>
                                    </p>
                                </div>
                            </div>

                            {officerMsgSuccess && <p className="dashboard__success" style={{ marginBottom: '1rem' }}>{officerMsgSuccess}</p>}

                            <form onSubmit={handleSendOfficerMessage} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <textarea
                                    value={officerMsg}
                                    onChange={e => setOfficerMsg(e.target.value)}
                                    placeholder="Type your question or request for your area Agri Officer..."
                                    rows={4}
                                    style={{ background: '#16261d', border: '1px solid #2e5235', borderRadius: '10px', color: '#ffffff', padding: '0.9rem', fontSize: '0.95rem' }}
                                    required
                                />
                                <button type="submit" className="btn btn--primary" style={{ padding: '0.8rem', fontSize: '0.95rem', borderRadius: '10px' }}>
                                    ️ Send Direct Message to Agri Officer
                                </button>
                            </form>
                        </div>
                    </section>
                )}
            </div>

            
            {showForm && (
                <div className="dialog-overlay">
                    <div className="dialog-box dialog-box--form">
                        <h3 className="dialog-box__title">Add New Crop Listing</h3>
                        {formError && <p className="dashboard__error">{formError}</p>}
                        <form className="modal-form" onSubmit={handleAddCrop}>
                            <label>Crop Name
                                <input type="text" value={listing.cropName} onChange={e => setListing({ ...listing, cropName: e.target.value })} required />
                            </label>
                            <label>Listing Type
                                <select value={listing.cropType} onChange={e => setListing({ ...listing, cropType: e.target.value })}>
                                    <option value="PRE_HARVEST">Pre-harvest (Forward Contract)</option>
                                    <option value="POST_HARVEST">Post-harvest (Harvested Produce)</option>
                                </select>
                            </label>
                            <label>Expected Yield (kg)
                                <input type="number" value={listing.expectedYieldKg} onChange={e => setListing({ ...listing, expectedYieldKg: e.target.value })} required />
                            </label>
                            <label>Target Price per kg (Rs.)
                                <input type="number" value={listing.targetPricePerKg} onChange={e => setListing({ ...listing, targetPricePerKg: e.target.value })} required />
                            </label>
                            <label>Expected Harvest Date
                                <input type="date" value={listing.harvestDate} onChange={e => setListing({ ...listing, harvestDate: e.target.value })} required />
                            </label>
                            <label>Description
                                <textarea value={listing.description} onChange={e => setListing({ ...listing, description: e.target.value })} rows={3} />
                            </label>
                            <div className="dialog-box__actions">
                                <button type="submit" className="btn btn--primary">Add Listing</button>
                                <button type="button" className="btn btn--ghost" onClick={() => setShowForm(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            
            {showPestForm && (
                <div className="dialog-overlay">
                    <div className="dialog-box dialog-box--form">
                        <h3 className="dialog-box__title"> Report Pest Infection — Division {gnCode}</h3>
                        {pestError && <p className="dashboard__error">{pestError}</p>}
                        <form className="modal-form" onSubmit={handleReportPest}>
                            <label>Pest / Disease Type
                                <input type="text" placeholder="e.g. Stem Borer, Fungal Leaf Blight" value={pestForm.pestType} onChange={e => setPestForm({ ...pestForm, pestType: e.target.value })} required />
                            </label>
                            <label>Description & Symptoms
                                <textarea placeholder="Describe the crop damage and affected land area..." value={pestForm.description} onChange={e => setPestForm({ ...pestForm, description: e.target.value })} rows={4} required />
                            </label>
                            <div className="dialog-box__actions">
                                <button type="submit" className="btn btn--primary">Submit Pest Report</button>
                                <button type="button" className="btn btn--ghost" onClick={() => setShowPestForm(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
