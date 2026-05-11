import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Facebook, Twitter, Instagram, Linkedin, HeartPulse, Send } from 'lucide-react';

import theme from '../theme';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = [
        {
            title: "Product",
            links: ["Health Tools", "AI Analysis", "Habit Tracker", "Education"]
        },
        {
            title: "Support",
            links: ["Help Center", "Privacy Policy", "Terms of Service", "Contact Us"]
        }
    ];

    return (
        <footer id="contact" style={{ 
            background: theme.colors.surface, 
            borderTop: `1px solid ${theme.colors.border}`,
            padding: '80px 0 40px',
            fontFamily: theme.typography.fontFamily
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div className="row g-5">
                    {/* Brand Section */}
                    <div className="col-lg-4">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                            <div style={{
                                width: '32px',
                                height: '32px',
                                background: theme.colors.gradient,
                                borderRadius: theme.radii.md,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <HeartPulse color="#fff" size={20} />
                            </div>
                            <span style={{
                                fontFamily: theme.typography.headingFont,
                                fontSize: '1.25rem',
                                fontWeight: theme.typography.weights.extrabold,
                                color: theme.colors.primary,
                                letterSpacing: '-0.02em'
                            }}>LungCare</span>
                        </div>
                        <p style={{ 
                            color: theme.colors.textSecondary, 
                            lineHeight: 1.6, 
                            marginBottom: '2rem',
                            maxWidth: '300px'
                        }}>
                            Advanced clinical insights and tracking tools for your respiratory health journey.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" style={{ 
                                    color: theme.colors.muted,
                                    transition: theme.transitions.default
                                }} onMouseOver={e => e.currentTarget.style.color = theme.colors.primary} onMouseOut={e => e.currentTarget.style.color = theme.colors.muted}>
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div className="col-6 col-lg-2">
                        <h4 style={{ 
                            fontSize: theme.typography.sizes.base, 
                            fontWeight: theme.typography.weights.bold,
                            marginBottom: '1.5rem',
                            color: theme.colors.text
                        }}>Product</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li style={{ marginBottom: '0.75rem' }}><a href="#tools" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Health Tools</a></li>
                            <li style={{ marginBottom: '0.75rem' }}><a href="#education" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>AI Analysis</a></li>
                            <li style={{ marginBottom: '0.75rem' }}><Link to="/smoking-counter" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Habit Tracker</Link></li>
                            <li style={{ marginBottom: '0.75rem' }}><Link to="/profile" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Dashboard</Link></li>
                        </ul>
                    </div>

                    <div className="col-6 col-lg-2">
                        <h4 style={{ 
                            fontSize: theme.typography.sizes.base, 
                            fontWeight: theme.typography.weights.bold,
                            marginBottom: '1.5rem',
                            color: theme.colors.text
                        }}>Support</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li style={{ marginBottom: '0.75rem' }}><Link to="/doctors-and-centers" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Help Center</Link></li>
                            <li style={{ marginBottom: '0.75rem' }}><a href="#hero" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Privacy Policy</a></li>
                            <li style={{ marginBottom: '0.75rem' }}><a href="#hero" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Terms of Service</a></li>
                            <li style={{ marginBottom: '0.75rem' }}><a href="#contact" style={{ textDecoration: 'none', color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm }}>Contact Us</a></li>
                        </ul>
                    </div>


                    {/* Newsletter Section */}
                    <div className="col-lg-4">
                        <h4 style={{ 
                            fontSize: theme.typography.sizes.base, 
                            fontWeight: theme.typography.weights.bold,
                            marginBottom: '1.5rem',
                            color: theme.colors.text
                        }}>Stay Healthy</h4>
                        <p style={{ 
                            color: theme.colors.textSecondary, 
                            fontSize: theme.typography.sizes.sm,
                            marginBottom: '1.5rem'
                        }}>Subscribe to get the latest health tips and medical news.</p>
                        <div style={{ 
                            display: 'flex', 
                            gap: '0.5rem', 
                            background: theme.colors.background,
                            padding: '0.5rem',
                            borderRadius: theme.radii.lg,
                            border: `1px solid ${theme.colors.border}`
                        }}>
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    flex: 1,
                                    padding: '0.5rem 1rem',
                                    fontSize: theme.typography.sizes.sm,
                                    outline: 'none',
                                    color: theme.colors.text
                                }}
                            />
                            <button style={{
                                background: theme.colors.primary,
                                color: '#fff',
                                border: 'none',
                                borderRadius: theme.radii.md,
                                padding: '0.5rem 1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div style={{ 
                    marginTop: '60px', 
                    paddingTop: '30px', 
                    borderTop: `1px solid ${theme.colors.border}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <p style={{ 
                        color: theme.colors.muted, 
                        fontSize: theme.typography.sizes.xs,
                        margin: 0
                    }}>
                        © {currentYear} LungCare. All medical data is handled with strict privacy protocols.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#hero" style={{ color: theme.colors.muted, fontSize: theme.typography.sizes.xs, textDecoration: 'none' }}>Privacy Policy</a>
                        <a href="#hero" style={{ color: theme.colors.muted, fontSize: theme.typography.sizes.xs, textDecoration: 'none' }}>Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;