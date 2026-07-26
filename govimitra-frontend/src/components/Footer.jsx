import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <div className="footer__brand">
                    <span className="footer__logo">🌾</span>
                    <div>
                        <strong>GoviMitra</strong>
                        <p>Sri Lanka National Agricultural Forward Contract & Telemetry Network</p>
                    </div>
                </div>

                <div className="footer__links">
                    <div className="footer__col">
                        <h4>Platform</h4>
                        <a href="/marketplace">Marketplace</a>
                        <a href="/sensors">Sensor Dashboard</a>
                        <a href="/register">Create Account</a>
                    </div>
                    <div className="footer__col">
                        <h4>Institution</h4>
                        <span>University of Sri Jayewardenepura</span>
                        <span>Faculty of Applied Sciences & Technology</span>
                        <span>GoviMitra &copy; 2026</span>
                    </div>
                    <div className="footer__col">
                        <h4>Contact</h4>
                        <span>Imesha</span>
                        <a href="mailto:support@govimitra.lk">support@govimitra.lk</a>
                        <span>University of Sri Jayewardenepura</span>
                    </div>
                </div>
            </div>
            <div className="footer__bottom">
                <p>GoviMitra 2026 — University of Sri Jayewardenepura · Empowering Sri Lankan Farmers</p>
            </div>
        </footer>
    );
}
