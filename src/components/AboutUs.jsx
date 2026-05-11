import React from 'react';
import theme from '../theme';
import { Heart, Shield, Award, Users } from 'lucide-react';

const AboutUs = () => {
    const values = [
        { icon: <Shield size={24} />, title: "Clinical Integrity", desc: "Every tool is validated against modern pulmonary standards." },
        { icon: <Heart size={24} />, title: "Patient First", desc: "Design and workflows built around the patient recovery journey." },
        { icon: <Award size={24} />, title: "Excellence", desc: "Commitment to 95%+ diagnostic accuracy and expert support." },
        { icon: <Users size={24} />, title: "Community", desc: "A supportive ecosystem of survivors, experts, and patients." }
    ];

    return (
        <section id="about" style={{ padding: '120px 0', background: theme.colors.background }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <div style={{ position: 'relative' }}>
                            <div style={{
                                position: 'absolute',
                                top: '-20px',
                                left: '-20px',
                                width: '120px',
                                height: '120px',
                                background: theme.colors.primaryLight,
                                borderRadius: '50%',
                                zIndex: -1
                            }} />
                            <img 
                                src="/Doctor Recommendation.jpg" 
                                alt="Our Mission" 
                                style={{ 
                                    width: '100%', 
                                    borderRadius: theme.radii['3xl'],
                                    boxShadow: theme.shadows.premium,
                                    border: `8px solid #fff`
                                }} 
                            />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div style={{ 
                            display: 'inline-block', 
                            color: theme.colors.primary, 
                            fontWeight: 'bold', 
                            fontSize: '0.9rem', 
                            textTransform: 'uppercase', 
                            letterSpacing: '0.1em',
                            marginBottom: '1rem' 
                        }}>
                            Our Mission
                        </div>
                        <h2 style={{ fontSize: '2.75rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem' }}>
                            Empowering Breaths through <span style={{ color: theme.colors.primary }}>Innovation.</span>
                        </h2>
                        <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                            LungCare is dedicated to bridging the gap between clinical excellence and accessible preventative care. We combine AI diagnostics with behavioral psychology to save lives, one breath at a time.
                        </p>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            {values.map((v, i) => (
                                <div key={i}>
                                    <div style={{ color: theme.colors.primary, marginBottom: '0.75rem' }}>{v.icon}</div>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem', color: theme.colors.text }}>{v.title}</h4>
                                    <p style={{ color: theme.colors.textSecondary, fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>{v.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;