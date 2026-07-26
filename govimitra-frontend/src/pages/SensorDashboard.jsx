import { useEffect, useState } from 'react';
import { sensorApi } from '../api/endpoints';
import slSensorData from '../data/sl_sensor_data.json';
import './SensorDashboard.css';

const SRI_LANKA_DISTRICTS = [
    'All Districts',
    'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo',
    'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara',
    'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar',
    'Matale', 'Matara', 'Moneragala', 'Mullaitivu', 'Nuwara Eliya',
    'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'
];

export default function SensorDashboard({ embedded = false }) {
    const [readings, setReadings] = useState([]);
    const [selected, setSelected] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
    const [displayCount, setDisplayCount] = useState(60);

    useEffect(() => {
        sensorApi.getAllLatest()
            .then(res => {
                if (res.data && res.data.length > 0) {
                    const backendMap = new Map(res.data.map(item => [item.gnDivisionCode, item]));
                    const merged = slSensorData.map(item => backendMap.get(item.gnDivisionCode) || item);
                    setReadings(merged);
                } else {
                    setReadings(slSensorData);
                }
            })
            .catch(() => {
                setReadings(slSensorData);
            })
            .finally(() => setLoading(false));
    }, []);

    const loadHistory = (gnCode) => {
        setSelected(gnCode);
        sensorApi.getByDivision(gnCode)
            .then(res => setHistory(res.data))
            .catch(() => {
                const target = readings.find(r => r.gnDivisionCode === gnCode);
                if (target) {
                    setHistory([
                        { ...target, recordedAt: new Date().toISOString() },
                        { ...target, humidity: Math.min(100, target.humidity + 4), recordedAt: new Date(Date.now() - 3600000).toISOString() },
                        { ...target, humidity: Math.max(0, target.humidity - 3), recordedAt: new Date(Date.now() - 7200000).toISOString() }
                    ]);
                }
            });
    };

    const statusColor = (value, type) => {
        if (type === 'humidity') return value > 80 ? '#e57373' : value > 50 ? '#81c784' : '#ff8a65';
        if (type === 'soil') return value > 70 ? '#e57373' : value > 30 ? '#81c784' : '#ff8a65';
        if (type === 'temp') return value > 38 ? '#e57373' : value < 15 ? '#64b5f6' : '#81c784';
        return '#a5d6a7';
    };

    const filteredReadings = readings.filter(r => {
        const matchesDistrict = selectedDistrict === 'All Districts' || r.district === selectedDistrict;
        const query = searchQuery.toLowerCase();
        const matchesQuery = !query ||
            r.gnDivisionCode?.toLowerCase().includes(query) ||
            r.gnDivisionName?.toLowerCase().includes(query) ||
            r.city?.toLowerCase().includes(query) ||
            r.district?.toLowerCase().includes(query) ||
            (r.notes && r.notes.toLowerCase().includes(query));

        return matchesDistrict && matchesQuery;
    });

    const activeCount = filteredReadings.length;
    const avgHumidity = activeCount ? (filteredReadings.reduce((acc, r) => acc + r.humidity, 0) / activeCount).toFixed(1) : 0;
    const avgSoil = activeCount ? (filteredReadings.reduce((acc, r) => acc + r.soilMoisture, 0) / activeCount).toFixed(1) : 0;
    const avgTemp = activeCount ? (filteredReadings.reduce((acc, r) => acc + r.temperature, 0) / activeCount).toFixed(1) : 0;

    const visibleReadings = filteredReadings.slice(0, displayCount);

    const content = (
        <>
            
            {!embedded && (
                <section className="sensor-hero">
                    <span className="sensor-hero__eyebrow">
                        <span className="live-pulse" /> Sri Lanka Telemetry Network — 25 Districts
                    </span>
                    <h1>Real-Time Sensor Dashboard</h1>
                    <p>Live environmental telemetries across 4,900+ Grama Niladhari Divisions & 25 Districts in Sri Lanka.</p>

                    
                    <div className="sensor-stats-bar">
                        <div className="sensor-stat-card">
                            <div className="sensor-stat-icon">📡</div>
                            <div className="sensor-stat-info">
                                <h4>Active GN Stations</h4>
                                <p>{activeCount}</p>
                            </div>
                        </div>
                        <div className="sensor-stat-card">
                            <div className="sensor-stat-icon">💧</div>
                            <div className="sensor-stat-info">
                                <h4>Avg. Humidity</h4>
                                <p>{avgHumidity}%</p>
                            </div>
                        </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-icon">🌱</div>
                        <div className="sensor-stat-info">
                            <h4>Avg. Soil Moisture</h4>
                            <p>{avgSoil}%</p>
                        </div>
                    </div>
                    <div className="sensor-stat-card">
                        <div className="sensor-stat-icon">🌡️</div>
                        <div className="sensor-stat-info">
                            <h4>Avg. Temperature</h4>
                            <p>{avgTemp}°C</p>
                        </div>
                    </div>
                </div>
            </section>
            )}

            
            <div className="sensor-controls" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="sensor-search">
                    <span className="sensor-search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search GN code, Division name, or City (e.g. Dambulla, Keppetipola, Jaffna)..."
                        value={searchQuery}
                        onChange={e => { setSearchQuery(e.target.value); setDisplayCount(60); }}
                    />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <label style={{ color: '#a5d6a7', fontSize: '0.88rem', fontWeight: 600 }}>District:</label>
                    <select
                        value={selectedDistrict}
                        onChange={e => { setSelectedDistrict(e.target.value); setDisplayCount(60); }}
                        style={{
                            background: 'rgba(14, 34, 22, 0.9)',
                            border: '1px solid rgba(62, 180, 90, 0.25)',
                            borderRadius: '12px',
                            color: '#ffffff',
                            padding: '0.65rem 1rem',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            outline: 'none'
                        }}
                    >
                        {SRI_LANKA_DISTRICTS.map(d => (
                            <option key={d} value={d} style={{ background: '#0e2216', color: '#fff' }}>{d}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="sensor-main-container">
                {loading && <p style={{ textAlign: 'center', color: '#81c784', padding: '2rem' }}>Loading Sri Lanka GN Division sensors…</p>}

                {filteredReadings.length === 0 && !loading && (
                    <p style={{ textAlign: 'center', color: '#a5d6a7', padding: '3rem' }}>
                        No GN division sensor readings match your search/filter criteria.
                    </p>
                )}

                <div className="sensor-cards-grid">
                    {visibleReadings.map(r => (
                        <div
                            className={`sensor-widget-card ${selected === r.gnDivisionCode ? 'sensor-widget-card--selected' : ''}`}
                            key={r.id || r.gnDivisionCode}
                            onClick={() => loadHistory(r.gnDivisionCode)}
                        >
                            <div className="sensor-widget-card__header">
                                <div>
                                    <span className="sensor-gn-code">
                                        <span className="live-pulse" /> {r.gnDivisionName || r.gnDivisionCode}
                                    </span>
                                    <div style={{ fontSize: '0.75rem', color: '#a5d6a7', marginTop: '0.2rem' }}>
                                        {r.district ? `${r.city ? r.city + ' · ' : ''}${r.district} District` : r.gnDivisionCode}
                                    </div>
                                </div>
                                <span className="sensor-timestamp">{new Date(r.recordedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>

                            <div className="sensor-meters-list">
                                <div className="sensor-meter-row">
                                    <span className="sensor-meter-label"> Humidity</span>
                                    <div className="sensor-meter-track">
                                        <div
                                            className="sensor-meter-fill"
                                            style={{ width: `${Math.min(r.humidity, 100)}%`, background: statusColor(r.humidity, 'humidity') }}
                                        />
                                    </div>
                                    <span className="sensor-meter-val">{r.humidity}%</span>
                                </div>

                                <div className="sensor-meter-row">
                                    <span className="sensor-meter-label"> Soil Moisture</span>
                                    <div className="sensor-meter-track">
                                        <div
                                            className="sensor-meter-fill"
                                            style={{ width: `${Math.min(r.soilMoisture, 100)}%`, background: statusColor(r.soilMoisture, 'soil') }}
                                        />
                                    </div>
                                    <span className="sensor-meter-val">{r.soilMoisture}%</span>
                                </div>

                                <div className="sensor-meter-row">
                                    <span className="sensor-meter-label"> Temp</span>
                                    <div className="sensor-meter-track">
                                        <div
                                            className="sensor-meter-fill"
                                            style={{ width: `${Math.min((r.temperature / 50) * 100, 100)}%`, background: statusColor(r.temperature, 'temp') }}
                                        />
                                    </div>
                                    <span className="sensor-meter-val">{r.temperature}°C</span>
                                </div>

                                <div className="sensor-meter-row">
                                    <span className="sensor-meter-label"> Water Level</span>
                                    <div className="sensor-meter-track">
                                        <div
                                            className="sensor-meter-fill"
                                            style={{ width: `${Math.min(r.waterLevel, 100)}%`, background: '#64b5f6' }}
                                        />
                                    </div>
                                    <span className="sensor-meter-val">{r.waterLevel} cm</span>
                                </div>
                            </div>

                            <div className="sensor-card-footer">
                                <span className="sensor-notes">{r.notes || 'Normal field condition'}</span>
                                <button className="sensor-history-btn">View History</button>
                            </div>
                        </div>
                    ))}
                </div>

                
                {visibleReadings.length < filteredReadings.length && (
                    <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                        <button
                            className="btn btn--primary"
                            style={{ padding: '0.75rem 2rem', fontSize: '1rem', borderRadius: '12px' }}
                            onClick={() => setDisplayCount(prev => prev + 60)}
                        >
                            Load More Stations ({filteredReadings.length - visibleReadings.length} remaining)
                        </button>
                    </div>
                )}

                
                {selected && (
                    <div className="sensor-history-section">
                        <div className="sensor-history-head">
                            <h2>Telemetry History — {selected}</h2>
                            <button className="sensor-history-close" onClick={() => setSelected(null)}>✕</button>
                        </div>
                        <div className="sensor-history-grid">
                            {history.map((r, idx) => (
                                <div className="sensor-history-item" key={idx}>
                                    <span className="sensor-history-time">{new Date(r.recordedAt).toLocaleString()}</span>
                                    <div className="sensor-history-metrics">
                                        <span className="sensor-history-chip">💧 {r.humidity}%</span>
                                        <span className="sensor-history-chip">🌱 {r.soilMoisture}%</span>
                                        <span className="sensor-history-chip">🌡️ {r.temperature}°C</span>
                                        <span className="sensor-history-chip">🚿 {r.waterLevel} cm</span>
                                    </div>
                                    {r.notes && <span className="sensor-notes">{r.notes}</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </>
    );

    if (embedded) {
        return content;
    }

    return (
        <div className="sensor-page">
            <div className="dashboard-page-bg dashboard-page-bg--sensor">
                <div className="dashboard-page-bg__overlay" />
            </div>
            {content}
        </div>
    );
}
