import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Sparkles, Zap, ShieldCheck, Star, Users, Heart } from 'lucide-react';
import theme from '../theme';
import { useAuth } from '../context/AuthContext';

const Hero = () => {
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();

    return (
        <section id="hero" style={{ 
            padding: '180px 0 120px',
            background: `radial-gradient(circle at 80% 20%, ${theme.colors.primaryLight}40, transparent), ${theme.colors.surface}`,
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Decorative Elements */}
            <div style={{ position: 'absolute', top: '10%', left: '5%', color: theme.colors.primary, opacity: 0.1 }}><Sparkles size={120} /></div>
            
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <div style={{ 
                            display: 'inline-flex', 
                            alignItems: 'center', 
                            gap: '0.5rem', 
                            background: '#fff', 
                            color: theme.colors.primary, 
                            padding: '0.5rem 1.25rem', 
                            borderRadius: theme.radii.full, 
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: '2.5rem',
                            boxShadow: theme.shadows.sm,
                            border: `1px solid ${theme.colors.border}50`
                        }}>
                            <Zap size={16} fill="currentColor" /> Advanced Medical SaaS
                        </div>
                        <h1 style={{ 
                            fontSize: '4.5rem', 
                            fontWeight: theme.typography.weights.extrabold,
                            color: theme.colors.text,
                            lineHeight: 1.05,
                            letterSpacing: '-0.04em',
                            marginBottom: '2rem'
                        }}>
                            Intelligent Care for Your <span style={{ color: theme.colors.primary, position: 'relative' }}>
                                Lungs.
                                <div style={{ position: 'absolute', bottom: '10%', left: 0, width: '100%', height: '8px', background: theme.colors.primaryLight, zIndex: -1, borderRadius: '4px' }} />
                            </span>
                        </h1>
                        <p style={{ 
                            fontSize: '1.25rem', 
                            color: theme.colors.textSecondary,
                            lineHeight: 1.6,
                            marginBottom: '3.5rem',
                            maxWidth: '560px'
                        }}>
                            Empowering patients with AI-driven diagnostic tools, behavioral habit tracking, and direct access to clinical specialists.
                        </p>
                        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }} className="hero-btns">
                            <button 
                                onClick={() => navigate(isLoggedIn ? '/profile' : '/signup')}
                                style={{
                                    background: theme.colors.primary,
                                    color: '#fff',
                                    border: 'none',
                                    padding: '1.25rem 3rem',
                                    borderRadius: theme.radii.xl,
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    boxShadow: theme.shadows.premium,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    cursor: 'pointer',
                                    transition: theme.transitions.default
                                }}
                                className="hero-primary-btn"
                            >
                                Get Started Free <ArrowRight size={20} />
                            </button>
                            <button 
                                onClick={() => document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' })}
                                style={{
                                    background: 'transparent',
                                    color: theme.colors.text,
                                    border: `1.5px solid ${theme.colors.border}`,
                                    padding: '1.25rem 2.5rem',
                                    borderRadius: theme.radii.xl,
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    cursor: 'pointer',
                                    transition: theme.transitions.default
                                }}
                                className="hero-secondary-btn"
                            >
                                <div style={{
                                    width: '28px',
                                    height: '28px',
                                    background: theme.colors.primaryLight,
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: theme.colors.primary
                                }}><Play size={14} fill="currentColor" /></div>
                                Clinical Overview
                            </button>
                        </div>
                        
                        {/* Trust Badges */}
                        <div style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '2.5rem', opacity: 0.6 }} className="hero-trust-badges">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '0.8rem' }}><ShieldCheck size={20} /> HIPAA COMPLIANT</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '0.8rem' }}><Star size={20} /> 4.9/5 RATING</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '0.8rem' }}><Users size={20} /> 10K+ USERS</div>
                        </div>
                    </div>
                    <div className="col-lg-6 d-none d-lg-block">
                        <div style={{ position: 'relative' }}>
                            <div style={{ 
                                background: theme.colors.surface, 
                                borderRadius: theme.radii['3xl'], 
                                padding: '2rem', 
                                boxShadow: theme.shadows.premium,
                                border: `1px solid ${theme.colors.border}50`,
                                position: 'relative',
                                zIndex: 2
                            }}>
                                <img 
                                    src="/—Pngtree—anatomical lung_16185722.png" 
                                    alt="Clinical Illustration" 
                                    style={{ 
                                        width: '100%', 
                                        maxWidth: '440px', 
                                        display: 'block', 
                                        margin: '0 auto',
                                        filter: 'drop-shadow(0 20px 40px rgba(15, 82, 186, 0.15))'
                                    }} 
                                />
                            </div>
                            {/* Floating Badge */}
                            <div style={{
                                position: 'absolute',
                                bottom: '10%',
                                right: '-5%',
                                background: '#fff',
                                padding: '1.5rem',
                                borderRadius: theme.radii.xl,
                                boxShadow: theme.shadows.premium,
                                zIndex: 3,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                border: `1px solid ${theme.colors.primary}20`
                            }}>
                                <div style={{ width: '40px', height: '40px', background: theme.colors.secondaryLight, color: theme.colors.secondary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Heart size={20} fill="currentColor" />
                                </div>
                                <div>
                                    <div style={{ fontSize: '1.25rem', fontWeight: 'bold', lineHeight: 1 }}>98%</div>
                                    <div style={{ fontSize: '0.7rem', color: theme.colors.textSecondary, fontWeight: 'bold', textTransform: 'uppercase' }}>Success Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .hero-primary-btn:hover {
                    transform: translateY(-4px);
                    background: ${theme.colors.primary}ee !important;
                }
                .hero-secondary-btn:hover {
                    background: ${theme.colors.primary}08 !important;
                    border-color: ${theme.colors.primary}40 !important;
                }
                @media (max-width: 992px) {
                    #hero { padding: 120px 0 60px !important; }
                    #hero h1 { fontSize: 3.5rem !important; }
                }
                @media (max-width: 768px) {
                    #hero h1 { fontSize: 2.75rem !important; }
                    #hero p { fontSize: 1.1rem !important; }
                    .hero-trust-badges { flex-wrap: wrap; gap: 1.5rem !important; }
                }
                @media (max-width: 480px) {
                    #hero h1 { fontSize: 2.25rem !important; }
                    .hero-btns { flex-direction: column; width: 100%; }
                    .hero-btns button { width: 100%; justify-content: center; }
                }
            `}</style>
        </section>
    );
};

export default Hero;