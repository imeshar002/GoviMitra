import { Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/authContextDef';

import Login from './pages/Login';
import Register from './pages/Register';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import Marketplace from './pages/Marketplace';
import OfficerDashboard from './pages/OfficerDashboard';
import FarmerProfile from './pages/FarmerProfile';
import BuyerProfile from './pages/BuyerProfile';
import SensorDashboard from './pages/SensorDashboard';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from "./pages/LandingPage.jsx";

function ProtectedRoute({ children, allowedRoles }) {
    const { user } = useContext(AuthContext);
    if (!user) return <Navigate to="/login" replace />;
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

function App() {
    return (
        <>
        <Navbar/>
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/sensors" element={<SensorDashboard />} />

            <Route path="/login" element={<Login />} />

            <Route path="/farmer" element={
                <ProtectedRoute allowedRoles={['FARMER']}>
                    <FarmerDashboard />
                </ProtectedRoute>
            } />

            <Route path="/buyer" element={
                <ProtectedRoute allowedRoles={['BUYER']}>
                    <BuyerDashboard />
                </ProtectedRoute>
            } />

            <Route path="/marketplace" element={
                <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'AGRI_OFFICER']}>
                    <Marketplace />
                </ProtectedRoute>
            } />

            <Route path="/officer" element={
                <ProtectedRoute allowedRoles={['AGRI_OFFICER']}>
                    <OfficerDashboard />
                </ProtectedRoute>
            } />

            <Route path="/profile/farmer/:id" element={
                <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'AGRI_OFFICER']}>
                    <FarmerProfile />
                </ProtectedRoute>
            } />
            <Route path="/profile/buyer/:id" element={
                <ProtectedRoute allowedRoles={['FARMER', 'BUYER', 'AGRI_OFFICER']}>
                    <BuyerProfile />
                </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>

    <Footer />
</>
    );
}

export default App;
