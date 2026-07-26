import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { notificationApi } from '../api/endpoints';
import './Navbar.css';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [scrolled, setScrolled] = useState(false);

    
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    
    useEffect(() => {
        if (!user) return;
        const fetchCount = () => {
            notificationApi.getUnreadCount(user.id)
                .then(res => setUnreadCount(res.data.count ?? res.data))
                .catch(() => {});
        };
        fetchCount();
        const interval = setInterval(fetchCount, 30000);
        return () => clearInterval(interval);
    }, [user]);

    const handleNotifClick = () => {
        if (!showNotifications && user) {
            notificationApi.getForUser(user.id)
                .then(res => {
                    setNotifications(res.data);
                    setUnreadCount(0);
                    notificationApi.markAllRead(user.id).catch(() => {});
                })
                .catch(() => {});
        }
        setShowNotifications(v => !v);
    };

    const handleLogout = () => { logout(); navigate('/login'); };

    const role = user?.role;
    const dashboardLink = role === 'FARMER' ? '/farmer'
        : role === 'BUYER' ? '/buyer'
        : role === 'AGRI_OFFICER' ? '/officer'
        : null;

    const isActive = (path) => location.pathname === path;

    return (
        <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
            <Link to={dashboardLink || '/login'} className="navbar__brand">
                <span className="navbar__brand-icon">🌾</span>
                <span>GoviMitra</span>
            </Link>

            <nav className="navbar__links">
                
                <Link to="/marketplace" className={`navbar__link ${isActive('/marketplace') ? 'navbar__link--active' : ''}`}>
                    Marketplace
                </Link>

                
                {(role === 'FARMER' || role === 'AGRI_OFFICER') && (
                    <Link to="/sensors" className={`navbar__link ${isActive('/sensors') ? 'navbar__link--active' : ''}`}>
                        Sensors
                    </Link>
                )}

                
                {dashboardLink && (
                    <Link to={dashboardLink} className={`navbar__link ${isActive(dashboardLink) ? 'navbar__link--active' : ''}`}>
                        Dashboard
                    </Link>
                )}

                
                {user && (
                    <div className="navbar__notif-wrap">
                        <button className="navbar__notif-btn" onClick={handleNotifClick}>
                            Notifications
                            {unreadCount > 0 && (
                                <span className="navbar__bell-badge">{unreadCount}</span>
                            )}
                        </button>
                        {showNotifications && (
                            <div className="navbar__notif-dropdown">
                                <div className="navbar__notif-header">Notifications</div>
                                {notifications.length === 0
                                    ? <p className="navbar__notif-empty">You are all caught up</p>
                                    : notifications.map(n => (
                                        <div key={n.id} className={`navbar__notif-item ${n.read ? '' : 'navbar__notif-item--unread'}`}>
                                            <span className="navbar__notif-type">{n.type?.replace('_', ' ')}</span>
                                            <p>{n.message}</p>
                                            <small>{new Date(n.createdAt).toLocaleString()}</small>
                                        </div>
                                    ))
                                }
                            </div>
                        )}
                    </div>
                )}

                {user ? (
                    <div className="navbar__user">
                        <div className="navbar__avatar">{user.name?.charAt(0)}</div>
                        <div className="navbar__user-info">
                            <span className="navbar__user-name">{user.name}</span>
                            <span className="navbar__role-badge">{role?.replace('_', ' ')}</span>
                        </div>
                        <button className="navbar__logout" onClick={handleLogout}>Logout</button>
                    </div>
                ) : (
                    <Link to="/login" className="navbar__cta">Log in</Link>
                )}
            </nav>
        </header>
    );
}
