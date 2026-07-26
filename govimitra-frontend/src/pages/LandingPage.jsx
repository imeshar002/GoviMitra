import { Link } from 'react-router-dom';
import './LandingPage.css';

import backgroundVideo from '../assets/GoviMitra_mp4.mp4';

export default function LandingPage() {
    return (
        <div className="landing-page">
            
            <video autoPlay loop muted playsInline className="hero-video">
                <source src={backgroundVideo} type="video/mp4" />
            </video>

            
            <div className="landing-hero">
                <h1>Marketplace for Sri Lankan Farmers</h1>

                <div className="landing-description">
                    <h2>...Breaking the Cycle of Unfair Pricing...</h2>
                    <p>
                        For generations, Sri Lankan farmers have been at the mercy of traditional supply chains.
                        Predatory middlemen control the market, leading to unpredictable, fluctuating prices that leave farmers
                        without a guaranteed income and buyers facing unstable costs.
                    </p>
                    <p>
                        <strong>GoviMitra changes this.</strong> By enabling direct, pre-harvest forward contracts,
                        we eliminate the middleman entirely. Farmers secure a fair, fixed value for their crops before the harvest
                        even begins, and buyers guarantee their supply at a stable price.
                    </p>
                </div>
            </div>
        </div>
    );
}