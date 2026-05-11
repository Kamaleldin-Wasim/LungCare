import React from 'react';
import { Activity, Brain, ShieldCheck } from 'lucide-react';
import theme from '../theme';

const HealthTools = () => {
    const features = [
        {
            icon: <Activity size={32} />,
            title: "Smart Tracking",
            desc: "Monitor your smoking habits and lung health progression with our intuitive AI-driven tools."
        },
        {
            icon: <Brain size={32} />,
            title: "Health Insights",
            desc: "Get personalized medical insights and risk assessments based on the latest clinical research."
        },
        {
            icon: <ShieldCheck size={32} />,
            title: "Expert Guided",
            desc: "Access verified resources and connect with specialized doctors and diagnostic centers."
        }
    ];

    return (
        <section id="tools" style={{ padding: '120px 0' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: '2.75rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.25rem' }}>Integrated Clinical Ecosystem</h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>A unified platform designed to manage every aspect of respiratory preventative care.</p>
                </div>
                <div className="row g-4">
                    {features.map((f, i) => (
                        <div key={i} className="col-lg-4">
                            <div style={{
                                background: theme.colors.surface,
                                padding: '3.5rem 3rem',
                                borderRadius: theme.radii['2xl'],
                                boxShadow: theme.shadows.premium,
                                height: '100%',
                                transition: theme.transitions.default,
                                border: `1px solid ${theme.colors.border}50`,
                                textAlign: 'center'
                            }} className="feature-card">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    background: theme.colors.primaryLight,
                                    borderRadius: theme.radii.xl,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: theme.colors.primary,
                                    margin: '0 auto 2.5rem',
                                    transition: '0.3s'
                                }} className="feature-icon">{f.icon}</div>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.bold, marginBottom: '1rem', color: theme.colors.text }}>{f.title}</h3>
                                <p style={{ color: theme.colors.textSecondary, lineHeight: 1.8, margin: 0, fontSize: '1rem' }}>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                .feature-card:hover {
                    transform: translateY(-10px);
                    border-color: ${theme.colors.primary}40 !important;
                }
                .feature-card:hover .feature-icon {
                    background: ${theme.colors.primary} !important;
                    color: #fff !important;
                    transform: scale(1.1);
                }
                @media (max-width: 992px) {
                    #tools { padding: 80px 0 !important; }
                    #tools h2 { fontSize: 2.25rem !important; }
                }
                @media (max-width: 768px) {
                    #tools h2 { fontSize: 1.85rem !important; }
                    .feature-card { padding: 2.5rem 2rem !important; }
                }
            `}</style>
        </section>
    );
};

export default HealthTools;