import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, HeartPulse, AlertCircle, ArrowLeft } from 'lucide-react';
import theme from '../../theme';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const validAdminEmail = "admin@lungcare.com";
        const validAdminPassword = "admin123";

        const users = JSON.parse(localStorage.getItem('users_list') || '[]');
        const foundUser = users.find(
            u => u.email === email && u.password === password
        );

        if (email === validAdminEmail && password === validAdminPassword) {
            login({
                name: 'Admin',
                email: validAdminEmail,
                role: 'admin'
            });
            navigate('/admin');
        } 
        else if (foundUser) {
            login({
                fullName: foundUser.fullName,
                email: foundUser.email,
                role: 'user'
            });
            navigate('/');
        } 
        else {
            setError('Invalid credentials. Please verify your email and password.');
        }
    };

    const inputWrapperStyle = {
        position: 'relative',
        marginBottom: '1.25rem'
    };

    const inputStyle = {
        width: '100%',
        padding: '0.875rem 1rem 0.875rem 2.75rem',
        borderRadius: theme.radii.lg,
        border: `1.5px solid ${theme.colors.border}`,
        fontSize: theme.typography.sizes.base,
        color: theme.colors.text,
        transition: theme.transitions.default,
        outline: 'none',
        background: theme.colors.surface
    };

    const iconStyle = {
        position: 'absolute',
        left: '0.875rem',
        top: '50%',
        transform: 'translateY(-50%)',
        color: theme.colors.muted
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            background: theme.colors.background,
            padding: '2rem'
        }}>
            <div style={{
                width: '100%',
                maxWidth: '440px',
                background: theme.colors.surface,
                borderRadius: theme.radii['2xl'],
                boxShadow: theme.shadows.premium,
                padding: '3rem',
                position: 'relative'
            }} className="login-card">

                {/* Back to Home */}
                <button 
                    onClick={() => navigate('/')}
                    style={{
                        position: 'absolute',
                        top: '1.5rem',
                        left: '1.5rem',
                        background: 'none',
                        border: 'none',
                        color: theme.colors.muted,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: theme.typography.sizes.sm,
                        fontWeight: theme.typography.weights.medium
                    }}
                >
                    <ArrowLeft size={16} /> Home
                </button>

                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        background: theme.colors.gradient,
                        borderRadius: theme.radii.lg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        boxShadow: theme.shadows.premium
                    }}>
                        <HeartPulse color="#fff" size={28} />
                    </div>

                    <h1 style={{ 
                        fontSize: '1.75rem', 
                        fontWeight: theme.typography.weights.extrabold, 
                        color: theme.colors.text,
                        marginBottom: '0.5rem'
                    }}>
                        Welcome back
                    </h1>

                    <p style={{ 
                        color: theme.colors.textSecondary, 
                        fontSize: theme.typography.sizes.sm 
                    }}>
                        Access your health profile and tracking data.
                    </p>
                </div>

                {error && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        background: '#FEF2F2',
                        color: theme.colors.error,
                        padding: '1rem',
                        borderRadius: theme.radii.lg,
                        fontSize: theme.typography.sizes.sm,
                        marginBottom: '1.5rem',
                        border: '1px solid #FEE2E2'
                    }}>
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={inputWrapperStyle}>
                        <Mail size={18} style={iconStyle} />
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                            required
                            style={inputStyle}
                        />
                    </div>

                    <div style={inputWrapperStyle}>
                        <Lock size={18} style={iconStyle} />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                            required
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
                        <Link 
                            to="/forgot-password" 
                            style={{ 
                                fontSize: theme.typography.sizes.sm, 
                                color: theme.colors.primary, 
                                textDecoration: 'none',
                                fontWeight: theme.typography.weights.semibold
                            }}
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <button 
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '1rem',
                            background: theme.colors.primary,
                            color: '#fff',
                            border: 'none',
                            borderRadius: theme.radii.lg,
                            fontSize: theme.typography.sizes.base,
                            fontWeight: theme.typography.weights.bold,
                            cursor: 'pointer',
                            boxShadow: theme.shadows.premium,
                            transition: theme.transitions.default
                        }}
                    >
                        Sign In
                    </button>
                </form>

                <p style={{ 
                    textAlign: 'center', 
                    marginTop: '2rem', 
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm
                }}>
                    Don't have an account?{" "}
                    <Link 
                        to="/signup" 
                        style={{ 
                            color: theme.colors.primary, 
                            fontWeight: theme.typography.weights.bold,
                            textDecoration: 'none'
                        }}
                    >
                        Create account
                    </Link>
                </p>
            </div>

            <style>{`
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                }
                @media (max-width: 480px) {
                    .login-card { padding: 2rem !important; }
                }
            `}</style>
        </div>
    );
};

export default Login;