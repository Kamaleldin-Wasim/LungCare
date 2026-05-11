import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Menu, X, User, LogOut, LayoutDashboard, HeartPulse } from 'lucide-react';
import theme from '../theme';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { isLoggedIn, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };


    const handleScrollTo = (id) => {
        setIsMenuOpen(false);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navLinks = [
        { label: 'Overview', id: 'hero' },
        { label: 'Health Tools', id: 'tools' },
        { label: 'Education', id: 'education' },
        { label: 'Community', id: 'stories' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <nav
            style={{
                background: scrolled ? theme.colors.glass : theme.colors.surface,
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? `1px solid ${theme.colors.border}` : '1px solid transparent',
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                transition: theme.transitions.default,
                padding: scrolled ? '0.75rem 0' : '1.25rem 0',
            }}
        >
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 1.5rem',
            }}>
                {/* Logo */}
                <Link to={isLoggedIn ? "/profile" : "/"} style={{ 
                    textDecoration: 'none', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.75rem' 
                }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: theme.colors.gradient,
                        borderRadius: theme.radii.lg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: theme.shadows.premium
                    }}>
                        <HeartPulse color="#fff" size={24} />
                    </div>
                    <span style={{
                        fontFamily: theme.typography.headingFont,
                        fontSize: '1.5rem',
                        fontWeight: theme.typography.weights.extrabold,
                        color: theme.colors.primary,
                        letterSpacing: '-0.02em'
                    }}>LungCare</span>
                </Link>


                {/* Desktop Links */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="nav-desktop">
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleScrollTo(link.id)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: theme.colors.textSecondary,
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.medium,
                                    cursor: 'pointer',
                                    transition: theme.transitions.fast,
                                    padding: '0.5rem',
                                }}
                                onMouseOver={e => e.currentTarget.style.color = theme.colors.primary}
                                onMouseOut={e => e.currentTarget.style.color = theme.colors.textSecondary}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: `1px solid ${theme.colors.border}`, paddingLeft: '1.5rem' }}>
                        {isLoggedIn ? (
                            <>
                                <button
                                    onClick={() => navigate('/profile')}
                                style={{
                                    background: theme.colors.primaryLight,
                                    color: theme.colors.primary,
                                    border: 'none',
                                    padding: '0.6rem 1.2rem',
                                    borderRadius: theme.radii.full,
                                    fontWeight: theme.typography.weights.semibold,
                                    fontSize: theme.typography.sizes.sm,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    cursor: 'pointer',
                                    transition: theme.transitions.default
                                }}
                                onMouseOver={e => e.currentTarget.style.background = theme.colors.primary + '15'}
                                onMouseOut={e => e.currentTarget.style.background = theme.colors.primaryLight}
                            >
                                <LayoutDashboard size={16} /> Dashboard
                            </button>
                            <button
                                onClick={handleLogout}
                                style={{
                                    background: 'none',
                                    border: `1px solid ${theme.colors.border}`,
                                    color: theme.colors.textSecondary,
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: theme.transitions.default
                                }}
                                onMouseOver={e => {
                                    e.currentTarget.style.color = theme.colors.error;
                                    e.currentTarget.style.borderColor = theme.colors.error + '40';
                                }}
                                onMouseOut={e => {
                                    e.currentTarget.style.color = theme.colors.textSecondary;
                                    e.currentTarget.style.borderColor = theme.colors.border;
                                }}
                                title="Sign Out"
                            >
                                <LogOut size={16} />
                            </button>
                        </>
                        ) : (
                            <>
                                <Link to="/login" style={{ 
                                    textDecoration: 'none', 
                                    color: theme.colors.textSecondary,
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.semibold
                                }}>Sign In</Link>
                                <Link to="/signup" style={{ 
                                    textDecoration: 'none', 
                                    background: theme.colors.primary,
                                    color: '#fff',
                                    padding: '0.6rem 1.4rem',
                                    borderRadius: theme.radii.full,
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.bold,
                                    boxShadow: theme.shadows.premium,
                                    transition: theme.transitions.default
                                }}>Join Free</Link>
                            </>
                        )}
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        color: theme.colors.text,
                        cursor: 'pointer'
                    }}
                    className="nav-mobile-toggle"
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
                    background: theme.colors.surface,
                    padding: '2rem',
                    boxShadow: theme.shadows.xl,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem',
                    borderTop: `1px solid ${theme.colors.border}`
                }}>
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleScrollTo(link.id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                textAlign: 'left',
                                fontSize: theme.typography.sizes.lg,
                                color: theme.colors.text,
                                fontWeight: theme.typography.weights.medium
                            }}
                        >
                            {link.label}
                        </button>
                    ))}
                    <div style={{ height: '1px', background: theme.colors.border }} />
                    {isLoggedIn ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button onClick={() => { setIsMenuOpen(false); navigate('/profile'); }} style={{
                                background: theme.colors.primary,
                                color: '#fff',
                                padding: '1rem',
                                borderRadius: theme.radii.lg,
                                border: 'none',
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem'
                            }}><LayoutDashboard size={18} /> Dashboard</button>
                            <button onClick={() => { setIsMenuOpen(false); handleLogout(); }} style={{
                                background: 'transparent',
                                color: theme.colors.error,
                                padding: '1rem',
                                borderRadius: theme.radii.lg,
                                border: `1px solid ${theme.colors.error}30`,
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem'
                            }}><LogOut size={18} /> Sign Out</button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <Link to="/login" style={{ textDecoration: 'none', color: theme.colors.text, fontWeight: theme.typography.weights.semibold, textAlign: 'center' }}>Sign In</Link>
                            <Link to="/signup" style={{ textDecoration: 'none', background: theme.colors.primary, color: '#fff', padding: '1rem', borderRadius: theme.radii.lg, fontWeight: theme.typography.weights.bold, textAlign: 'center' }}>Join Free</Link>
                        </div>
                    )}
                </div>
            )}

            <style>{`
                @media (max-width: 992px) {
                    .nav-desktop { display: none !important; }
                    .nav-mobile-toggle { display: block !important; }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;