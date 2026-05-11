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
            // Allow time for navigation and component mount
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    const offset = 80; // Account for fixed navbar
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = element.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 300);
        } else {
            const element = document.getElementById(id);
            if (element) {
                const offset = 80;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = element.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };

    const navLinks = [
        { label: 'Overview', id: 'hero' },
        { label: 'Services', id: 'tools' },
        { label: 'Education', id: 'education' },
        { label: 'Community', id: 'stories' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <nav
            style={{
                background: scrolled ? theme.colors.glass : theme.colors.surface,
                backdropFilter: scrolled ? 'blur(16px)' : 'none',
                borderBottom: scrolled ? `1px solid ${theme.colors.border}80` : '1px solid transparent',
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                padding: scrolled ? '0.6rem 0' : '1.25rem 0',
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
                <Link to="/" onClick={() => setIsMenuOpen(false)} style={{ 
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="nav-desktop">
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {navLinks.map((link) => (
                            <button
                                key={link.id}
                                onClick={() => handleScrollTo(link.id)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: theme.colors.textSecondary,
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.semibold,
                                    cursor: 'pointer',
                                    transition: theme.transitions.default,
                                    padding: '0.6rem 1rem',
                                    borderRadius: theme.radii.md
                                }}
                                onMouseOver={e => {
                                    e.currentTarget.style.color = theme.colors.primary;
                                    e.currentTarget.style.background = theme.colors.primaryLight + '50';
                                }}
                                onMouseOut={e => {
                                    e.currentTarget.style.color = theme.colors.textSecondary;
                                    e.currentTarget.style.background = 'none';
                                }}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: `1px solid ${theme.colors.border}`, paddingLeft: '1.5rem' }}>
                        {isLoggedIn ? (
                            <>
                                <button
                                    onClick={() => { setIsMenuOpen(false); navigate('/profile'); }}
                                style={{
                                    background: theme.colors.primaryLight,
                                    color: theme.colors.primary,
                                    border: 'none',
                                    padding: '0.6rem 1.4rem',
                                    borderRadius: theme.radii.full,
                                    fontWeight: theme.typography.weights.bold,
                                    fontSize: theme.typography.sizes.sm,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    cursor: 'pointer',
                                    transition: theme.transitions.default
                                }}
                                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                            >
                                <LayoutDashboard size={16} /> Dashboard
                            </button>
                            <button
                                onClick={handleLogout}
                                style={{
                                    background: 'none',
                                    border: `1px solid ${theme.colors.border}`,
                                    color: theme.colors.textSecondary,
                                    width: '38px',
                                    height: '38px',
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
                                    e.currentTarget.style.background = theme.colors.error + '05';
                                }}
                                onMouseOut={e => {
                                    e.currentTarget.style.color = theme.colors.textSecondary;
                                    e.currentTarget.style.borderColor = theme.colors.border;
                                    e.currentTarget.style.background = 'none';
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
                                    color: theme.colors.text,
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.bold,
                                    padding: '0.6rem 1rem'
                                }}>Sign In</Link>
                                <Link to="/signup" style={{ 
                                    textDecoration: 'none', 
                                    background: theme.colors.primary,
                                    color: '#fff',
                                    padding: '0.7rem 1.6rem',
                                    borderRadius: theme.radii.full,
                                    fontSize: theme.typography.sizes.sm,
                                    fontWeight: theme.typography.weights.bold,
                                    boxShadow: theme.shadows.premium,
                                    transition: theme.transitions.default
                                }}
                                onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                                onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                                >Join Free</Link>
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
                        cursor: 'pointer',
                        padding: '0.5rem'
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
                    padding: '1.5rem',
                    boxShadow: theme.shadows.xl,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    borderTop: `1px solid ${theme.colors.border}80`,
                    maxHeight: '90vh',
                    overflowY: 'auto'
                }}>
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleScrollTo(link.id)}
                            style={{
                                background: 'none',
                                border: 'none',
                                textAlign: 'left',
                                fontSize: '1.1rem',
                                color: theme.colors.text,
                                fontWeight: theme.typography.weights.semibold,
                                padding: '1rem'
                            }}
                        >
                            {link.label}
                        </button>
                    ))}
                    <div style={{ height: '1px', background: theme.colors.border, margin: '0.5rem 0' }} />
                    {isLoggedIn ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '0.5rem 0' }}>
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
                                background: theme.colors.error + '10',
                                color: theme.colors.error,
                                padding: '1rem',
                                borderRadius: theme.radii.lg,
                                border: 'none',
                                fontWeight: theme.typography.weights.bold,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem'
                            }}><LogOut size={18} /> Sign Out</button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0.5rem 0' }}>
                            <Link to="/login" onClick={() => setIsMenuOpen(false)} style={{ textDecoration: 'none', color: theme.colors.text, fontWeight: theme.typography.weights.bold, textAlign: 'center', padding: '1rem' }}>Sign In</Link>
                            <Link to="/signup" onClick={() => setIsMenuOpen(false)} style={{ textDecoration: 'none', background: theme.colors.primary, color: '#fff', padding: '1.25rem', borderRadius: theme.radii.lg, fontWeight: theme.typography.weights.bold, textAlign: 'center' }}>Join Free</Link>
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