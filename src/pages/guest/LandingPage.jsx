import React from 'react';
import theme from '../../theme';
import Hero from '../../components/Hero';
import HealthTools from '../../components/HealthTools';
import Education from '../../components/Education';
import Seminars from '../../components/Seminars';
import SuccessStories from '../../components/SuccessStories';
import AboutUs from '../../components/AboutUs';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LandingPage = () => {
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();

    const StatItem = ({ value, label }) => (
        <div style={{ textAlign: 'center', padding: '1rem' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.primary, lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, textTransform: 'uppercase', marginTop: '0.5rem', letterSpacing: '0.05em' }}>{label}</div>
        </div>
    );

    return (
        <div style={{ background: theme.colors.background }}>
            {/* Hero Section */}
            <Hero />

                        {/* Impact Section */}
            <section style={{ padding: '60px 0', borderBottom: `1px solid ${theme.colors.border}40` }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1.5rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                        <StatItem value="500k+" label="Lung Scans Analyzed" />
                        <StatItem value="94%" label="Diagnostic Accuracy" />
                        <StatItem value="15min" label="Avg. Response Time" />
                        <StatItem value="12" label="Global Research Awards" />
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <AboutUs />

            {/* Solution Section */}
            <HealthTools />

            {/* Diagnostic Tools Section */}
            <Education />

                        {/* Community Proof - Stories */}
            <div id="stories" style={{ background: theme.colors.surface }}><SuccessStories /></div>

            {/* Final CTA Footer */}
            <section style={{ padding: '120px 0', textAlign: 'center', background: theme.colors.background }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem' }}>
                    <h2 style={{ fontSize: '3.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem', lineHeight: 1.1 }}>Ready for a Healthier Future?</h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.25rem', marginBottom: '3.5rem' }}>Experience the most advanced pulmonary care platform in the industry.</p>
                    <button 
                        onClick={() => navigate(isLoggedIn ? '/profile' : '/signup')}
                        style={{
                            background: theme.colors.primary,
                            color: '#fff',
                            border: 'none',
                            padding: '1.25rem 4rem',
                            borderRadius: theme.radii.full,
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            boxShadow: theme.shadows.premium,
                            cursor: 'pointer',
                            transition: '0.3s'
                        }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        Create My Account
                    </button>
                </div>
            </section>

            {/* Deep Dive - Education (Seminars) */}
            <div id="seminars"><Seminars /></div>

        </div>
    );
};

export default LandingPage;