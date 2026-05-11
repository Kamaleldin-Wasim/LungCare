import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    ShieldCheck, 
    Heart, 
    ArrowRight, 
    CheckCircle2, 
    ClipboardCheck, 
    Clock, 
    Zap, 
    Trophy, 
    Brain, 
    Activity, 
    Stethoscope, 
    Target,
    Smile,
    AlertCircle,
    ArrowLeft
} from 'lucide-react';
import theme from '../../theme';

const QuitSmokingPrograms = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const JourneyStep = ({ number, title, subtitle, items }) => (
        <div style={{ 
            display: 'flex', 
            gap: '2rem', 
            marginBottom: '4rem', 
            position: 'relative',
            flexWrap: 'wrap'
        }} className="journey-step">
            <div style={{ 
                width: '48px', 
                height: '48px', 
                background: theme.colors.primary, 
                color: '#fff', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontWeight: 'bold', 
                fontSize: '1.25rem',
                flexShrink: 0,
                zIndex: 1,
                boxShadow: theme.shadows.sm
            }}>
                {number}
            </div>
            <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ color: theme.colors.primary, fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{subtitle}</p>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: '1rem' 
                }}>
                    {items.map((item, i) => (
                        <div key={i} style={{ 
                            background: theme.colors.surface, 
                            padding: '1.25rem', 
                            borderRadius: theme.radii.lg, 
                            border: `1px solid ${theme.colors.border}40`,
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.75rem'
                        }}>
                            <CheckCircle2 size={18} color={theme.colors.primary} style={{ marginTop: '2px' }} />
                            <span style={{ fontSize: '0.95rem', color: theme.colors.textSecondary, lineHeight: 1.4 }}>{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 1.5rem 80px' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                
                <button 
                    onClick={() => navigate('/profile')}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: theme.colors.muted,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '2rem',
                        fontSize: theme.typography.sizes.sm,
                        fontWeight: theme.typography.weights.semibold,
                        transition: theme.transitions.default
                    }}
                    onMouseOver={e => e.currentTarget.style.color = theme.colors.primary}
                    onMouseOut={e => e.currentTarget.style.color = theme.colors.muted}
                >
                    <ArrowLeft size={16} /> Back to Dashboard
                </button>

                {/* Hero Section */}
                <header style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <div style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        background: theme.colors.primaryLight, 
                        color: theme.colors.primary, 
                        padding: '0.6rem 1.5rem', 
                        borderRadius: theme.radii.full, 
                        fontSize: '0.8rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '1.5rem'
                    }}>
                        <ShieldCheck size={18} /> Clinical Cessation Protocol
                    </div>
                    <h1 style={{ fontSize: '4rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem', lineHeight: 1.1 }}>Reclaiming Pulmonary Autonomy</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.25rem', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto' }}>
                        Our evidence-based program combines clinical tracking, behavioral psychology, and physiological milestones to ensure a sustainable transition to a smoke-free life.
                    </p>
                </header>


                {/* Program Overview */}
                <section style={{ marginBottom: '6rem' }}>
                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                        gap: '2rem' 
                    }}>
                        <div style={{ 
                            background: theme.colors.surface, 
                            padding: '3rem', 
                            borderRadius: theme.radii['3xl'], 
                            boxShadow: theme.shadows.premium,
                            border: `1px solid ${theme.colors.border}50`
                        }}>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem' }}>The Clinical Approach</h2>
                            <p style={{ color: theme.colors.textSecondary, lineHeight: 1.8, marginBottom: '2rem' }}>
                                Unlike standard quitting methods, our protocol is designed around the <strong>Transtheoretical Model of Change</strong>. We address the biological addiction alongside the psychological behavioral patterns that trigger usage.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {[
                                    { icon: Brain, text: "Behavioral Trigger Analysis" },
                                    { icon: Stethoscope, text: "Clinical Symptom Monitoring" },
                                    { icon: Target, text: "Evidence-Based Milestone Setting" }
                                ].map((feature, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: theme.colors.text }}>
                                        <div style={{ color: theme.colors.primary }}><feature.icon size={20} /></div>
                                        <span style={{ fontWeight: 'bold', fontSize: '1rem' }}>{feature.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div style={{ 
                            background: theme.colors.text, 
                            color: '#fff', 
                            padding: '3rem', 
                            borderRadius: theme.radii['3xl'], 
                            boxShadow: theme.shadows.premium,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Why Professional Guidance?</h3>
                            <p style={{ opacity: 0.8, lineHeight: 1.7, marginBottom: '2rem' }}>
                                Clinical data shows that smokers who utilize a structured cessation program are <strong>60% more likely</strong> to remain smoke-free after one year compared to those attempting without support.
                            </p>
                            <button 
                                onClick={() => navigate('/nicotine-test')}
                                style={{ 
                                    background: theme.colors.primary, 
                                    color: '#fff', 
                                    border: 'none', 
                                    padding: '1rem 2rem', 
                                    borderRadius: theme.radii.lg, 
                                    fontWeight: 'bold', 
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    width: 'fit-content'
                                }}
                            >
                                Get Started <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </section>

                {/* Quitting Journey Section */}
                <section style={{ marginBottom: '8rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>The Cessation Pathway</h2>
                        <p style={{ color: theme.colors.textSecondary }}>A four-stage clinical journey toward physiological recovery.</p>
                    </div>

                    <div style={{ position: 'relative' }}>
                        <div style={{ 
                            position: 'absolute', 
                            left: '23px', 
                            top: '40px', 
                            bottom: '40px', 
                            width: '2px', 
                            background: `linear-gradient(to bottom, ${theme.colors.primary}, ${theme.colors.border}40)` 
                        }} />
                        
                        <JourneyStep 
                            number="1" 
                            title="Pre-Cessation Preparation" 
                            subtitle="Week 1-2: Readiness Phase"
                            items={[
                                "Identification of usage triggers",
                                "Environment optimization",
                                "Cessation day scheduling",
                                "Social support activation"
                            ]}
                        />
                        <JourneyStep 
                            number="2" 
                            title="Acute Withdrawal Management" 
                            subtitle="Days 1-7: The Critical Transition"
                            items={[
                                "Hydration & metabolic stabilization",
                                "Behavioral substitution techniques",
                                "Craving duration monitoring",
                                "Symptom management (Insomnia/Irritability)"
                            ]}
                        />
                        <JourneyStep 
                            number="3" 
                            title="Physiological Restoration" 
                            subtitle="Weeks 2-8: Systemic Healing"
                            items={[
                                "Cardiovascular normalization",
                                "Pulmonary cilia regeneration",
                                "Exercise tolerance increase",
                                "Taste and smell acuity recovery"
                            ]}
                        />
                        <JourneyStep 
                            number="4" 
                            title="Long-Term Maintenance" 
                            subtitle="Months 3+: Resilience Phase"
                            items={[
                                "Relapse prevention strategies",
                                "Lifestyle identity shift",
                                "Chronic risk factor reduction",
                                "Global health monitoring"
                            ]}
                        />
                    </div>
                </section>

                {/* Support Tools & Progress Section */}
                <section style={{ marginBottom: '8rem' }}>
                    <div style={{ 
                        background: theme.colors.surface, 
                        borderRadius: theme.radii['3xl'], 
                        padding: '4rem', 
                        boxShadow: theme.shadows.premium,
                        border: `1px solid ${theme.colors.border}50`
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
                            <ClipboardCheck size={32} color={theme.colors.primary} />
                            <h2 style={{ fontSize: '2rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0 }}>Integrated Support Toolkit</h2>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
                            <div style={{ display: 'flex', gap: '1.25rem' }}>
                                <div style={{ color: theme.colors.primary }}><Clock size={24} /></div>
                                <div>
                                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Real-time Recovery Clock</h4>
                                    <p style={{ fontSize: '0.9rem', color: theme.colors.textSecondary, margin: 0 }}>Precise tracking of smoke-free duration and pulmonary healing milestones.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1.25rem' }}>
                                <div style={{ color: theme.colors.secondary }}><Zap size={24} /></div>
                                <div>
                                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Craving Intervention</h4>
                                    <p style={{ fontSize: '0.9rem', color: theme.colors.textSecondary, margin: 0 }}>Evidence-based behavioral cues to redirect acute nicotine cravings.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1.25rem' }}>
                                <div style={{ color: '#F59E0B' }}><Trophy size={24} /></div>
                                <div>
                                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Milestone Achievements</h4>
                                    <p style={{ fontSize: '0.9rem', color: theme.colors.textSecondary, margin: 0 }}>Gamified rewards system for clinical milestones and financial savings.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Medical Benefits Timeline */}
                <section style={{ marginBottom: '8rem' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, textAlign: 'center', marginBottom: '4rem' }}>Clinical Benefits Timeline</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                        {[
                            { time: "24 Hours", benefit: "Risk of myocardial infarction decreases.", icon: Heart },
                            { time: "48 Hours", benefit: "Nerve endings begin to regenerate.", icon: Activity },
                            { time: "72 Hours", benefit: "Bronchial tubes relax, increasing capacity.", icon: Smile },
                            { time: "1 Year", benefit: "Excess risk of coronary heart disease is halved.", icon: ShieldCheck }
                        ].map((item, i) => (
                            <div key={i} style={{ 
                                background: theme.colors.surface, 
                                padding: '2rem', 
                                borderRadius: theme.radii.xl, 
                                border: `1px solid ${theme.colors.border}30`,
                                textAlign: 'center',
                                transition: '0.3s'
                            }} className="benefit-card">
                                <div style={{ color: theme.colors.primary, marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}><item.icon size={32} /></div>
                                <h5 style={{ fontWeight: 'bold', color: theme.colors.primary, marginBottom: '0.5rem' }}>{item.time}</h5>
                                <p style={{ fontSize: '0.85rem', color: theme.colors.textSecondary, margin: 0, lineHeight: 1.5 }}>{item.benefit}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Tips & Relapse Prevention */}
                <section style={{ marginBottom: '6rem' }}>
                    <div style={{ background: theme.colors.secondaryLight, borderRadius: theme.radii['3xl'], padding: '4rem', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
                        <div style={{ flex: 1, minWidth: '300px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: theme.colors.secondary, marginBottom: '1.5rem' }}>
                                <AlertCircle size={24} />
                                <span style={{ fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase' }}>Crisis Management</span>
                            </div>
                            <h2 style={{ fontSize: '2rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem' }}>Overcoming Cravings</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <div style={{ width: '8px', height: '8px', background: theme.colors.secondary, borderRadius: '50%' }} />
                                    <p style={{ margin: 0, color: theme.colors.textSecondary }}><strong>The 5-Minute Rule:</strong> Cravings typically subside within 3-5 minutes.</p>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <div style={{ width: '8px', height: '8px', background: theme.colors.secondary, borderRadius: '50%' }} />
                                    <p style={{ margin: 0, color: theme.colors.textSecondary }}><strong>Deep Breathing:</strong> Stimulates the vagus nerve to reduce nicotine anxiety.</p>
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <div style={{ width: '8px', height: '8px', background: theme.colors.secondary, borderRadius: '50%' }} />
                                    <p style={{ margin: 0, color: theme.colors.textSecondary }}><strong>Hydration Therapy:</strong> Flushes toxins and provides oral sensory relief.</p>
                                </div>
                            </div>
                        </div>
                        <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
                            <div style={{ background: '#fff', padding: '2.5rem', borderRadius: theme.radii['2xl'], boxShadow: theme.shadows.sm }}>
                                <h4 style={{ fontWeight: 'bold', marginBottom: '1.5rem' }}>Need Immediate Support?</h4>
                                <p style={{ fontSize: '0.9rem', color: theme.colors.textSecondary, marginBottom: '2rem' }}>Access our clinical support line or browse our emergency guided meditation for acute cravings.</p>
                                <button style={{ 
                                    width: '100%', 
                                    background: theme.colors.text, 
                                    color: '#fff', 
                                    border: 'none', 
                                    padding: '1rem', 
                                    borderRadius: theme.radii.lg, 
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}>
                                    Access Support Hotline
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <div style={{ textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem' }}>Begin Your Clinical Journey</h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        Join thousands of users who have successfully reclaimed their lung health through our verified cessation protocol.
                    </p>
                    <button 
                        onClick={() => navigate('/smoking-counter')}
                        style={{ 
                            background: theme.colors.primary, 
                            color: '#fff', 
                            border: 'none', 
                            padding: '1.25rem 4rem', 
                            borderRadius: theme.radii.full, 
                            fontWeight: 'bold', 
                            fontSize: '1.1rem',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            boxShadow: theme.shadows.premium,
                            transition: theme.transitions.default
                        }}
                        className="cta-btn"
                    >
                        Initialize Cessation Tracker <ArrowRight size={22} />
                    </button>
                </div>
            </div>

            <style>{`
                .benefit-card:hover {
                    transform: translateY(-8px);
                    border-color: ${theme.colors.primary}50 !important;
                    box-shadow: ${theme.shadows.premium} !important;
                }
                .cta-btn:hover {
                    transform: scale(1.05);
                    box-shadow: 0 20px 40px rgba(15, 82, 186, 0.3) !important;
                }
                @media (max-width: 992px) {
                    header h1 { fontSize: 2.5rem !important; }
                    header p { fontSize: 1.1rem !important; }
                }
                @media (max-width: 768px) {
                    header h1 { fontSize: 2rem !important; }
                    .journey-step { gap: 1rem !important; }
                }
            `}</style>
        </div>
    );
};

export default QuitSmokingPrograms;