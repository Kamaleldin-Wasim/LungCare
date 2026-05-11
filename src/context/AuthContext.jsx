import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = () => {
        const isLogged = localStorage.getItem('isLogged') === 'true';
        if (isLogged) {
            setUser({
                name: localStorage.getItem('userName'),
                email: localStorage.getItem('userEmail'),
                role: localStorage.getItem('role') || 'user'
            });
        } else {
            setUser(null);
        }
        setLoading(false);
    };

    useEffect(() => {
        checkAuth();
        // Listen for storage changes from other tabs
        window.addEventListener('storage', checkAuth);
        return () => window.removeEventListener('storage', checkAuth);
    }, []);

    const login = (userData) => {
        localStorage.setItem('isLogged', 'true');
        localStorage.setItem('userName', userData.fullName || userData.name);
        localStorage.setItem('role', userData.role);
        localStorage.setItem('userEmail', userData.email);
        
        setUser({
            name: userData.fullName || userData.name,
            email: userData.email,
            role: userData.role
        });
        
        // Notify other components in the same tab
        window.dispatchEvent(new Event('storage'));
    };

    const logout = () => {
        localStorage.removeItem('isLogged');
        localStorage.removeItem('userName');
        localStorage.removeItem('role');
        localStorage.removeItem('userEmail');
        setUser(null);
        window.dispatchEvent(new Event('storage'));
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, isLoggedIn: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
