import { useState } from 'react';
import { AuthContext } from './authContextDef';


export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('govimitra_user');
        return stored ? JSON.parse(stored) : null;
    });

    const login = (userData) => {

        setUser(userData);
        localStorage.setItem('govimitra_user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('govimitra_user');
    };

    
    const isVerifiedBuyer = user?.role === 'BUYER' && user?.verified === true;

    return (
        <AuthContext.Provider value={{ user, login, logout, isVerifiedBuyer }}>
            {children}
        </AuthContext.Provider>
    );
}
