
import { createContext, useContext, useEffect, useState } from 'react';
import authService from '../services/authService';

const C = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Verify existing authentication when the application starts
    useEffect(() => {
        const verifySession = async () => {
            const token = localStorage.getItem('erp_token');

            if (!token) {
                localStorage.removeItem('erp_user');
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                // Verify token with Spring Boot backend
                const verifiedUser = await authService.getCurrentUser();

                if (!verifiedUser) {
                    throw new Error('Invalid authentication session');
                }

                setUser(verifiedUser);
                localStorage.setItem(
                    'erp_user',
                    JSON.stringify(verifiedUser)
                );
            } catch (error) {
                console.error('Session verification failed:', error);

                localStorage.removeItem('erp_user');
                localStorage.removeItem('erp_token');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        verifySession();
    }, []);

    // Login
    const login = async (credentials) => {
        setLoading(true);

        try {
            const response = await authService.login(credentials);

            if (!response?.user || !response?.token) {
                throw new Error('Invalid login response from server');
            }

            localStorage.setItem(
                'erp_token',
                response.token
            );

            localStorage.setItem(
                'erp_user',
                JSON.stringify(response.user)
            );

            setUser(response.user);

            return response.user;
        } finally {
            setLoading(false);
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem('erp_user');
        localStorage.removeItem('erp_token');
        setUser(null);
    };

    return (
        <C.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated: !!user
            }}
        >
            {children}
        </C.Provider>
    );
}

export const useAuth = () => useContext(C);
