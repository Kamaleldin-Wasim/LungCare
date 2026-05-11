import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Users, HeartPulse, Building2, LogOut, Globe, Menu, X, ShieldAlert, LayoutDashboard } from 'lucide-react';
import theme from '../theme';

const AdminNavbar = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const navItemClick = (path) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    return (
        <nav style={{
            background: theme.colors.text, // Darker for admin contrast
            padding: '1rem 0',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            boxShadow: theme.shadows.lg
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 2rem'
            }}>
                {/* Brand */}
                <div 
                    onClick={() => navItemClick('/admin')}
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        cursor: 'pointer' 
                    }}
                >
                    <div style={{
                        width: '36px',
                        height: '36px',
                        background: theme.colors.primary,
                        borderRadius: theme.radii.md,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ShieldAlert color="#fff" size={22} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{
                            fontFamily: theme.typography.headingFont,
                            fontSize: '1.25rem',
                            fontWeight: theme.typography.weights.extrabold,
                            color: '#fff',
                            lineHeight: 1
                        }}>LungCare</span>
                        <span style={{ fontSize: '0.65rem', color: theme.colors.primary, fontWeight: theme.typography.weights.bold, textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '2px' }}>Admin Console</span>
                    </div>
                </div>

                {/* Desktop Menu */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="admin-nav-desktop">
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {[
                            { label: 'Overview', path: '/admin', icon: <LayoutDashboard size={18} /> },
                            { label: 'Doctors', path: '/admin/doctors', icon: <Users size={18} /> },
                            { label: 'Facilities', path: '/admin/hospitals', icon: <Building2 size={18} /> },
                            { label: 'Stories', path: '/admin/stories', icon: <HeartPulse size={18} /> }
                        ].map((item, idx) => (
                            <button
                                key={idx}
                                onClick={() => navItemClick(item.path)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'rgba(255,255,255,0.7)',
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.medium,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    padding: '0.5rem 1rem',
                                    borderRadius: theme.radii.md,
                                    cursor: 'pointer',
                                    transition: theme.transitions.fast
                                }}
                                onMouseOver={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                                onMouseOut={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; e.currentTarget.style.background = 'none'; }}
                            >
                                {item.icon} {item.label}
                            </button>
                        ))}
                    </div>

                    <div style={{ height: '24px', width: '1px', background: 'rgba(255,255,255,0.1)' }} />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button 
                            onClick={() => navItemClick('/')}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                color: '#fff',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '0.5rem 1rem',
                                borderRadius: theme.radii.full,
                                fontSize: theme.typography.sizes.xs,
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            <Globe size={14} /> Live Site
                        </button>
                        <button 
                            onClick={handleLogout}
                            style={{
                                background: theme.colors.error + '20',
                                color: theme.colors.error,
                                border: `1px solid ${theme.colors.error}40`,
                                padding: '0.5rem 1rem',
                                borderRadius: theme.radii.full,
                                fontSize: theme.typography.sizes.xs,
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            <LogOut size={14} /> Exit
                        </button>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        color: '#fff',
                        cursor: 'pointer'
                    }}
                    className="admin-nav-mobile-toggle"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: theme.colors.text,
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    borderTop: '1px solid rgba(255,255,255,0.1)'
                }}>
                    {['Overview', 'Doctors', 'Facilities', 'Stories'].map((item) => (
                        <button key={item} style={{
                            background: 'none',
                            border: 'none',
                            color: '#fff',
                            textAlign: 'left',
                            fontSize: '1.1rem',
                            padding: '0.5rem 0'
                        }}>{item}</button>
                    ))}
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
                    <button onClick={handleLogout} style={{ color: theme.colors.error, background: 'none', border: 'none', textAlign: 'left', fontWeight: 'bold' }}>Sign Out</button>
                </div>
            )}

            <style>{`
                @media (max-width: 992px) {
                    .admin-nav-desktop { display: none !important; }
                    .admin-nav-mobile-toggle { display: block !important; }
                }
            `}</style>
        </nav>
    );
};

export default AdminNavbar;