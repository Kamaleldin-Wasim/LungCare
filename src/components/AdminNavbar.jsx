import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Users, Building2, LogOut, Globe, Menu, X, ShieldAlert, LayoutDashboard, HeartPulse } from 'lucide-react';
import theme from '../theme';
import { useAuth } from '../context/AuthContext';

const AdminNavbar = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItemClick = (path) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    const adminLinks = [
        { label: 'Overview', path: '/admin', icon: <LayoutDashboard size={18} /> },
        { label: 'Doctors', path: '/admin/doctors', icon: <Users size={18} /> },
        { label: 'Facilities', path: '/admin/hospitals', icon: <Building2 size={18} /> },
        { label: 'Stories', path: '/admin/stories', icon: <HeartPulse size={18} /> }
    ];

    return (
        <nav style={{
            background: theme.colors.text, 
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
                <Link 
                    to="/admin"
                    style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        cursor: 'pointer',
                        textDecoration: 'none'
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
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="admin-nav-desktop">
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {adminLinks.map((item, idx) => (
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
                                    padding: '0.6rem 1rem',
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
                            onClick={() => navigate('/')}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                color: '#fff',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '0.5rem 1.2rem',
                                borderRadius: theme.radii.full,
                                fontSize: theme.typography.sizes.xs,
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                            onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                        >
                            <Globe size={14} /> Live Site
                        </button>
                        <button 
                            onClick={handleLogout}
                            style={{
                                background: theme.colors.error + '20',
                                color: theme.colors.error,
                                border: `1px solid ${theme.colors.error}40`,
                                padding: '0.5rem 1.2rem',
                                borderRadius: theme.radii.full,
                                fontSize: theme.typography.sizes.xs,
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                            onMouseOver={e => e.currentTarget.style.background = theme.colors.error + '30'}
                            onMouseOut={e => e.currentTarget.style.background = theme.colors.error + '20'}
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
                        cursor: 'pointer',
                        padding: '0.5rem'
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
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: theme.shadows.xl
                }}>
                    {adminLinks.map((item, idx) => (
                        <button 
                            key={idx} 
                            onClick={() => navItemClick(item.path)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'rgba(255,255,255,0.8)',
                                textAlign: 'left',
                                fontSize: '1rem',
                                padding: '0.75rem 1rem',
                                borderRadius: theme.radii.md,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem'
                            }}
                        >
                            {item.icon} {item.label}
                        </button>
                    ))}
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '0.5rem 0' }} />
                    <button 
                        onClick={() => navItemClick('/')}
                        style={{ 
                            color: '#fff', 
                            background: 'rgba(255,255,255,0.05)', 
                            border: 'none', 
                            textAlign: 'left', 
                            padding: '0.75rem 1rem',
                            borderRadius: theme.radii.md,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem'
                        }}
                    >
                        <Globe size={18} /> View Live Site
                    </button>
                    <button 
                        onClick={handleLogout} 
                        style={{ 
                            color: theme.colors.error, 
                            background: theme.colors.error + '10', 
                            border: 'none', 
                            textAlign: 'left', 
                            fontWeight: 'bold',
                            padding: '0.75rem 1rem',
                            borderRadius: theme.radii.md,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            marginTop: '0.5rem'
                        }}
                    >
                        <LogOut size={18} /> Sign Out
                    </button>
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