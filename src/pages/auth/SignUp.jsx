import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, HeartPulse, ArrowLeft, ShieldCheck } from 'lucide-react';
import theme from '../../theme';
import { useAuth } from '../../context/AuthContext';

const SignUp = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const existingUsers = JSON.parse(localStorage.getItem('users_list') || '[]');
        if (existingUsers.some(user => user.email === formData.email)) {
            setError("This email is already registered.");
            return;
        }

        const newUser = {
            fullName: formData.fullName,
            email: formData.email,
            password: formData.password,
            role: 'user'
        };

        existingUsers.push(newUser);
        localStorage.setItem('users_list', JSON.stringify(existingUsers));
        
        login({
            fullName: newUser.fullName,
            email: newUser.email,
            role: 'user'
        });
        
        navigate('/');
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
                maxWidth: '480px',
                background: theme.colors.surface,
                borderRadius: theme.radii['2xl'],
                boxShadow: theme.shadows. premium,
                padding: '3rem',
                position: 'relative'
            }} className="signup-card">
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
                        <ShieldCheck color="#fff" size={28} />
                    </div>
                    <h1 style={{ 
                        fontSize: '1.75rem', 
                        fontWeight: theme.typography.weights.extrabold, 
                        color: theme.colors.text,
                        marginBottom: '0.5rem'
                    }}>Create account</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>
                        Join LungCare and start your journey today.
                    </p>
                </div>

                {error && (
                    <div style={{
                        background: '#FEF2F2',
                        color: theme.colors.error,
                        padding: '1rem',
                        borderRadius: theme.radii.lg,
                        fontSize: theme.typography.sizes.sm,
                        marginBottom: '1.5rem',
                        border: '1px solid #FEE2E2',
                        textAlign: 'center'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div style={inputWrapperStyle}>
                        <User size={18} style={iconStyle} />
                        <input 
                            type="text" 
                            placeholder="Full name" 
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            required
                            style={inputStyle}
                            className="auth-input"
                        />
                    </div>
                    <div style={inputWrapperStyle}>
                        <Mail size={18} style={iconStyle} />
                        <input 
                            type="email" 
                            placeholder="Email address" 
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                            style={inputStyle}
                            className="auth-input"
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ ...inputWrapperStyle, flex: 1 }}>
                            <Lock size={18} style={iconStyle} />
                            <input 
                                type="password" 
                                placeholder="Password" 
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                style={inputStyle}
                                className="auth-input"
                            />
                        </div>
                        <div style={{ ...inputWrapperStyle, flex: 1 }}>
                            <Lock size={18} style={iconStyle} />
                            <input 
                                type="password" 
                                placeholder="Confirm" 
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                required
                                style={inputStyle}
                                className="auth-input"
                            />
                        </div>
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
                            transition: theme.transitions.default,
                            marginTop: '1rem'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        Create Account
                    </button>
                </form>

                <p style={{ 
                    textAlign: 'center', 
                    marginTop: '2rem', 
                    color: theme.colors.textSecondary,
                    fontSize: theme.typography.sizes.sm
                }}>
                    Already have an account? <Link to="/login" style={{ 
                        color: theme.colors.primary, 
                        fontWeight: theme.typography.weights.bold,
                        textDecoration: 'none'
                    }}>Sign In</Link>
                </p>
            </div>

            <style>{`
                .auth-input:focus {
                    border-color: ${theme.colors.primary} !important;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                }
                @media (max-width: 480px) {
                    .signup-card { padding: 2rem !important; }
                }
            `}</style>
        </div>
    );
};

export default SignUp;