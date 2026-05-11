import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { KeyRound, Mail, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import theme from '../../theme';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [foundPass, setFoundPass] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const users = JSON.parse(localStorage.getItem('users_list') || '[]');
        const user = users.find(u => u.email === email);

        if (user) {
            setFoundPass(user.password);
            setSubmitted(true);
        } else if (email === "admin@lungcare.com") {
            setFoundPass("admin123");
            setSubmitted(true);
        } else {
            alert("This email is not registered in our system.");
        }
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
            {/* Minimalist Background Decoration */}
            <div style={{ position: 'fixed', top: '-10%', left: '-5%', width: '40%', height: '40%', background: theme.colors.primaryLight, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5, zIndex: 0 }} />
            <div style={{ position: 'fixed', bottom: '-10%', right: '-5%', width: '40%', height: '40%', background: theme.colors.secondaryLight, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.5, zIndex: 0 }} />

            <div style={{ 
                width: '100%', 
                maxWidth: '450px', 
                background: 'rgba(255, 255, 255, 0.8)', 
                backdropFilter: 'blur(20px)',
                borderRadius: theme.radii['3xl'], 
                padding: '3rem', 
                boxShadow: theme.shadows.premium,
                border: '1px solid rgba(255, 255, 255, 0.5)',
                position: 'relative',
                zIndex: 1
            }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                    <div style={{ 
                        width: '64px', 
                        height: '64px', 
                        background: theme.colors.primaryLight, 
                        color: theme.colors.primary, 
                        borderRadius: theme.radii.xl, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        margin: '0 auto 1.5rem' 
                    }}>
                        {submitted ? <CheckCircle2 size={32} /> : <KeyRound size={32} />}
                    </div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>
                        {submitted ? "Account Found" : "Reset Password"}
                    </h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '0.95rem' }}>
                        {submitted 
                            ? "Your access credentials have been retrieved." 
                            : "Enter your clinical email to retrieve your password."}
                    </p>
                </div>

                {!submitted ? (
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>EMAIL ADDRESS</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: theme.colors.muted }} />
                                <input 
                                    type="email" 
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required 
                                    style={{ 
                                        width: '100%', 
                                        padding: '0.875rem 1rem 0.875rem 3rem', 
                                        borderRadius: theme.radii.lg, 
                                        border: `1.5px solid ${theme.colors.border}`, 
                                        background: '#fff',
                                        fontSize: '1rem',
                                        transition: theme.transitions.default
                                    }}
                                />
                            </div>
                        </div>

                        <button type="submit" style={{ 
                            width: '100%', 
                            background: theme.colors.primary, 
                            color: '#fff', 
                            border: 'none', 
                            padding: '1rem', 
                            borderRadius: theme.radii.lg, 
                            fontWeight: 'bold', 
                            fontSize: '1rem',
                            cursor: 'pointer',
                            boxShadow: theme.shadows.premium,
                            marginBottom: '2rem'
                        }}>
                            Recover Account
                        </button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ 
                            background: theme.colors.primaryLight, 
                            padding: '2rem', 
                            borderRadius: theme.radii.xl, 
                            marginBottom: '2.5rem',
                            border: `1px solid ${theme.colors.primary}20`
                        }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.primary, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Your Current Password</p>
                            <h3 style={{ fontSize: '2rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.primary, margin: 0 }}>{foundPass}</h3>
                        </div>
                        <button 
                            onClick={() => navigate('/login')}
                            style={{ 
                                width: '100%', 
                                background: theme.colors.primary, 
                                color: '#fff', 
                                border: 'none', 
                                padding: '1rem', 
                                borderRadius: theme.radii.lg, 
                                fontWeight: 'bold', 
                                cursor: 'pointer',
                                boxShadow: theme.shadows.premium,
                                marginBottom: '2rem'
                            }}
                        >
                            Proceed to Login
                        </button>
                    </div>
                )}

                <div style={{ textAlign: 'center' }}>
                    <Link to="/login" style={{ 
                        color: theme.colors.textSecondary, 
                        fontSize: '0.9rem', 
                        textDecoration: 'none', 
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}>
                        <ArrowLeft size={16} /> Back to Sign In
                    </Link>
                </div>

                <div style={{ marginTop: '3rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: theme.colors.muted, fontSize: '0.75rem', fontWeight: 'bold' }}>
                    <ShieldCheck size={14} /> SECURE CLINICAL ACCESS
                </div>
            </div>

            <style>{`
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    outline: none;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                }
            `}</style>
        </div>
    );
};

export default ForgotPassword;