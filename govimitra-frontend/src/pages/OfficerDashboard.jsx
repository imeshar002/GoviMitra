import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { pestApi, sensorApi, authApi, notificationApi } from '../api/endpoints';
import './SensorDashboard.css';
import './Dashboard.css';

export default function OfficerDashboard() {
    const { user } = useAuth();
    const gnCode = user?.gnDivisionCode || 'GND-DAM-04';

    const [complaints, setComplaints] = useState([]);
    const [readings, setReadings] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [pendingBuyers, setPendingBuyers] = useState([]);
    const [verifySuccess, setVerifySuccess] = useState('');
    const [verifyError, setVerifyError] = useState('');
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('pests');

    const loadData = () => {
        Promise.all([
            pestApi.getByDivision(gnCode),
            sensorApi.getByDivision(gnCode),
            notificationApi.getForUser(user.id),
            authApi.getUnverifiedBuyers().catch(() => ({ data: [] }))
        ])
            .then(([pestsRes, sensorsRes, notifRes, buyersRes]) => {
                setComplaints(pestsRes.data || []);
                setReadings(sensorsRes.data || []);
                setNotifications(notifRes.data || []);
                setPendingBuyers(buyersRes.data || []);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadData(); }, []);

    const handleResolvePest = async (id) => {
        try {
            await pestApi.resolve(id);
            loadData();
        } catch (err) { alert(err.message); }
    };

    const handleVerifyBuyer = async (buyerId) => {
        setVerifyError(''); setVerifySuccess('');
        try {
            await authApi.verifyBuyer(buyerId);
            setVerifySuccess('Buyer verified and approved successfully!');
            loadData();
        } catch (err) { setVerifyError(err.message); }
    };

    const scrollToComplaints = () => {
        document.getElementById('pest-complaints-section').scrollIntoView({ behavior: 'smooth' });
    };

    const openComplaints = complaints.filter(c => c.status === 'OPEN');
    const alertNotifs = notifications.filter(n => n.type === 'PEST_ALERT' && !n.read);

    if (loading) return <div className="sensor-page" style={{ paddingTop: '3rem', textAlign: 'center', color: '#81c784' }}><p>Loading officer portal…</p></div>;

    return (
        <div className="sensor-page">
            <div className="dashboard-page-bg dashboard-page-bg--sensor">
                <div className="dashboard-page-bg__overlay" />
            </div>

            
            <section className="sensor-hero">
                <span className="sensor-hero__eyebrow">
                    <span className="live-pulse" /> Agriculture Officer Portal — {gnCode}
                </span>
                <h1 style={{ color: '#ffffff', textShadow: '0 4px 20px rgba(0,0,0,0.8)', fontSize: '2.4rem' }}>
                    GN Division: {gnCode} · Badge #: {user?.officerBadgeNumber || 'AO-2024-0042'}
                </h1>

                
                <div className="sensor-stats-bar">
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Pest Complaints</h4>
                            <p>{openComplaints.length} Open</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Buyer Approvals</h4>
                            <p>{pendingBuyers.length} Pending</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Telemetries Logged</h4>
                            <p>{readings.length}</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-info">
                            <h4>Active Alerts</h4>
                            <p>{alertNotifs.length}</p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="sensor-main-container" style={{ marginTop: '2rem' }}>
                
                {alertNotifs.length > 0 && (
                    <div className="dashboard__banner dashboard__banner--alert" style={{ marginBottom: '2rem', background: 'rgba(229, 57, 53, 0.25)', border: '1px solid #e53935', cursor: 'pointer' }} onClick={scrollToComplaints}>
                        <strong style={{ color: '#ff8a80', fontSize: '1.1rem' }}>
                             {alertNotifs.length} new pest alert{alertNotifs.length > 1 ? 's' : ''} in your division! (Click to view)
                        </strong>
                        <p style={{ color: '#ffffff', marginTop: '0.4rem' }}>{alertNotifs[0]?.message}</p>
                    </div>
                )}

                {verifySuccess && <p className="dashboard__success">{verifySuccess}</p>}
                {verifyError && <p className="dashboard__error">{verifyError}</p>}

                
                <div className="marketplace__tabs" style={{ marginBottom: '2rem' }}>
                    <button className={`marketplace__tab ${activeTab === 'pests' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('pests')}>
                        Pest Reports ({openComplaints.length})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'buyers' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('buyers')}>
                        Buyer Approvals ({pendingBuyers.length})
                    </button>
                    <button className={`marketplace__tab ${activeTab === 'sensor-history' ? 'marketplace__tab--active' : ''}`}
                        onClick={() => setActiveTab('sensor-history')}>
                        Division Telemetries ({readings.length})
                    </button>
                </div>

                
                {activeTab === 'pests' && (
                    <section id="pest-complaints-section" className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                            <h2 style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.6rem', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                                 Pest Infection Reports — Division {gnCode}
                            </h2>
                        </div>
                        {complaints.length === 0 ? (
                            <p className="dashboard__empty">No pest complaints reported for your division.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                {complaints.map(c => (
                                    <article className="contract-card-horizontal" key={c.id} style={{ gridTemplateColumns: '260px 1fr 180px' }}>
                                        <div className="contract-card-horizontal__left">
                                            <div>
                                                <h3 className="contract-card-horizontal__crop-name" style={{ color: '#ff8a80', fontSize: '1.2rem', fontWeight: 700 }}>
                                                     {c.pestType}
                                                </h3>
                                                <div className="contract-card-horizontal__farmer" style={{ color: '#a5d6a7' }}>
                                                    FARMER:  <Link to={`/profile/farmer/${c.farmerId}`} className="link" style={{ color: '#ffffff', fontWeight: 700, textDecoration: 'underline' }}>{c.farmerName}</Link>
                                                </div>
                                                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.3rem' }}>
                                                    DATE: {new Date(c.reportedAt).toLocaleString()}
                                                </div>
                                            </div>
                                            <div>
                                                <span className={`badge ${c.status === 'OPEN' ? 'badge--red' : c.status === 'NOTIFIED' ? 'badge--orange' : 'badge--green'}`}>
                                                    {c.status}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="contract-card-horizontal__center">
                                            <p style={{ color: '#ffffff', fontSize: '0.98rem', lineHeight: '1.6', margin: 0, fontWeight: 500 }}>
                                                {c.description}
                                            </p>
                                        </div>

                                        <div className="contract-card-horizontal__right">
                                            {c.status !== 'RESOLVED' ? (
                                                <button className="btn btn--small btn--primary" style={{ width: '100%' }}
                                                    onClick={() => handleResolvePest(c.id)}>
                                                    ✓ Mark Resolved
                                                </button>
                                            ) : (
                                                <span className="badge badge--green">Resolved</span>
                                            )}
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                
                {activeTab === 'buyers' && (
                    <section className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                            <h2 style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.6rem', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                                 Pending Buyer Verification Requests
                            </h2>
                        </div>
                        {pendingBuyers.length === 0 ? (
                            <p className="dashboard__empty">All buyer accounts are currently verified and approved.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                                {pendingBuyers.map(b => (
                                    <article className="contract-card-horizontal" key={b.id} style={{ gridTemplateColumns: '280px 1fr 200px' }}>
                                        <div className="contract-card-horizontal__left">
                                            <div>
                                                <h3 className="contract-card-horizontal__crop-name" style={{ color: '#90caf9', fontSize: '1.2rem', fontWeight: 700 }}>
                                                     {b.organizationName || b.name}
                                                </h3>
                                                <div className="contract-card-horizontal__docnum" style={{ color: '#a5d6a7' }}>
                                                    Reg #: {b.companyRegNumber}
                                                </div>
                                            </div>
                                            <div>
                                                <span className="badge badge--orange">Pending Verification</span>
                                            </div>
                                        </div>

                                        <div className="contract-card-horizontal__center">
                                            <dl className="contract-crop-grid">
                                                <div>
                                                    <dt>Contact Person</dt>
                                                    <dd style={{ fontFamily: 'var(--font-body)', color: '#ffffff' }}>{b.name}</dd>
                                                </div>
                                                <div>
                                                    <dt>Email</dt>
                                                    <dd style={{ fontFamily: 'var(--font-body)', color: '#ffffff' }}>{b.email}</dd>
                                                </div>
                                                <div>
                                                    <dt>Phone</dt>
                                                    <dd style={{ fontFamily: 'var(--font-body)', color: '#ffffff' }}>{b.phone || 'N/A'}</dd>
                                                </div>
                                                <div>
                                                    <dt>Website</dt>
                                                    <dd style={{ fontFamily: 'var(--font-body)', color: '#90caf9' }}>{b.website || 'N/A'}</dd>
                                                </div>
                                            </dl>
                                        </div>

                                        <div className="contract-card-horizontal__right">
                                            <button className="btn btn--primary btn--small" style={{ width: '100%' }}
                                                onClick={() => handleVerifyBuyer(b.id)}>
                                                ✓ Verify & Approve
                                            </button>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                
                {activeTab === 'sensor-history' && (
                    <section className="dashboard__section">
                        <div className="dashboard__section-head" style={{ marginBottom: '1.2rem' }}>
                            <h2 style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.6rem', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
                                 Division Telemetry History — {gnCode}
                            </h2>
                        </div>
                        {readings.length === 0 ? (
                            <p className="dashboard__empty">No sensor telemetries recorded yet for division {gnCode}.</p>
                        ) : (
                            <div className="sensor-cards-grid">
                                {readings.map(r => (
                                    <div className="sensor-widget-card" key={r.id}>
                                        <div className="sensor-widget-card__header">
                                            <span className="sensor-gn-code">
                                                <span className="live-pulse" /> {r.gnDivisionCode}
                                            </span>
                                            <span className="sensor-timestamp">{new Date(r.recordedAt).toLocaleString()}</span>
                                        </div>

                                        <div className="sensor-meters-list">
                                            <div className="sensor-meter-row">
                                                <span className="sensor-meter-label"> Humidity</span>
                                                <div className="sensor-meter-track">
                                                    <div className="sensor-meter-fill" style={{ width: `${Math.min(r.humidity, 100)}%`, background: '#81c784' }} />
                                                </div>
                                                <span className="sensor-meter-val">{r.humidity}%</span>
                                            </div>
                                            <div className="sensor-meter-row">
                                                <span className="sensor-meter-label"> Soil Moisture</span>
                                                <div className="sensor-meter-track">
                                                    <div className="sensor-meter-fill" style={{ width: `${Math.min(r.soilMoisture, 100)}%`, background: '#81c784' }} />
                                                </div>
                                                <span className="sensor-meter-val">{r.soilMoisture}%</span>
                                            </div>
                                            <div className="sensor-meter-row">
                                                <span className="sensor-meter-label">🌡 Temp</span>
                                                <div className="sensor-meter-track">
                                                    <div className="sensor-meter-fill" style={{ width: `${Math.min((r.temperature / 50) * 100, 100)}%`, background: '#81c784' }} />
                                                </div>
                                                <span className="sensor-meter-val">{r.temperature}°C</span>
                                            </div>
                                            <div className="sensor-meter-row">
                                                <span className="sensor-meter-label"> Water Level</span>
                                                <div className="sensor-meter-track">
                                                    <div className="sensor-meter-fill" style={{ width: `${Math.min(r.waterLevel, 100)}%`, background: '#64b5f6' }} />
                                                </div>
                                                <span className="sensor-meter-val">{r.waterLevel} cm</span>
                                            </div>
                                        </div>

                                        {r.notes && <p className="sensor-notes" style={{ marginTop: '0.8rem' }}>{r.notes}</p>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}
            </div>
        </div>
    );
}
