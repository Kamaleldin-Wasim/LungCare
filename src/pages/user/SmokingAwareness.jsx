import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ShieldCheck, Heart, AlertCircle, ArrowRight, Zap, Thermometer, Clock, Activity, ArrowLeft } from 'lucide-react';
import theme from '../../theme';

const SmokingAwareness = () => {
    const navigate = useNavigate();

    useEffect(() => { 
        window.scrollTo(0, 0); 
    }, []);

    const HighlightBox = ({ title, text, icon: Icon, color }) => (
        <div style={{ 
            background: color + '08', 
            borderLeft: `4px solid ${color}`, 
            padding: '1.5rem', 
            borderRadius: theme.radii.lg,
            marginBottom: '2rem'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: color }}>
                <Icon size={20} />
                <span style={{ fontWeight: 'bold', fontSize: '0.9rem', textTransform: 'uppercase' }}>{title}</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.95rem', color: theme.colors.textSecondary, lineHeight: 1.6 }}>{text}</p>
        </div>
    );

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 1.5rem 80px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                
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
                <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <div style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        background: theme.colors.primaryLight, 
                        color: theme.colors.primary, 
                        padding: '0.5rem 1.25rem', 
                        borderRadius: theme.radii.full, 
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '1.5rem'
                    }}>
                        <BookOpen size={16} /> Clinical Education Series
                    </div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem', lineHeight: 1.1 }}>Understanding Tobacco Pathology</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.25rem', lineHeight: 1.6, maxWidth: '750px', margin: '0 auto' }}>
                        An in-depth medical analysis of how inhaled toxins interact with the human biological system and the long-term clinical consequences of tobacco consumption.
                    </p>
                </header>

                <article style={{ color: theme.colors.textSecondary, lineHeight: 1.8, fontSize: '1.1rem' }}>
                    
                    {/* Section 1 */}
                    <section style={{ marginBottom: '4rem' }}>
                        <h2 style={{ color: theme.colors.text, fontSize: '2rem', fontWeight: theme.typography.weights.bold, marginBottom: '1.5rem' }}>The Biochemistry of Inhalation</h2>
                        <p>
                            When tobacco is combusted, it produces a complex mixture of over <strong>7,000 chemicals</strong>. At least 70 of these are confirmed carcinogens. Upon inhalation, these substances cross the alveolar-capillary membrane within seconds, entering the systemic circulation.
                        </p>
                        <p>
                            The primary addictive component, <strong>Nicotine</strong>, reaches the brain in approximately 7 to 10 seconds, binding to nicotinic acetylcholine receptors and triggering a surge of dopamine. This rapid neurological response creates the chemical dependency that complicates cessation efforts.
                        </p>
                        
                        <HighlightBox 
                            title="Toxicological Alert"
                            text="Inhaled smoke contains Carbon Monoxide, which binds to hemoglobin with 200 times more affinity than oxygen, directly reducing the blood's oxygen-carrying capacity."
                            icon={AlertCircle}
                            color={theme.colors.error}
                        />
                    </section>

                    {/* Section 2 */}
                    <section style={{ marginBottom: '4rem' }}>
                        <h2 style={{ color: theme.colors.text, fontSize: '2rem', fontWeight: theme.typography.weights.bold, marginBottom: '1.5rem' }}>Systemic Physiological Impact</h2>
                        <p>
                            Tobacco use is not merely a respiratory issue; it is a <strong>systemic vascular disease</strong>. The toxins cause immediate endothelial dysfunction—damage to the inner lining of the blood vessels—which leads to atherosclerosis (hardening of the arteries).
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                            <div style={{ background: theme.colors.surface, padding: '2rem', borderRadius: theme.radii.xl, boxShadow: theme.shadows.sm, border: `1px solid ${theme.colors.border}40` }}>
                                <Heart size={24} color={theme.colors.primary} style={{ marginBottom: '1rem' }} />
                                <h4 style={{ color: theme.colors.text, fontWeight: 'bold' }}>Cardiovascular</h4>
                                <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Increased risk of myocardial infarction (heart attack), stroke, and peripheral artery disease.</p>
                            </div>
                            <div style={{ background: theme.colors.surface, padding: '2rem', borderRadius: theme.radii.xl, boxShadow: theme.shadows.sm, border: `1px solid ${theme.colors.border}40` }}>
                                <Thermometer size={24} color={theme.colors.secondary} style={{ marginBottom: '1rem' }} />
                                <h4 style={{ color: theme.colors.text, fontWeight: 'bold' }}>Metabolic</h4>
                                <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Decreased insulin sensitivity and increased risk of Type 2 Diabetes and chronic inflammation.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section style={{ marginBottom: '4rem' }}>
                        <h2 style={{ color: theme.colors.text, fontSize: '2rem', fontWeight: theme.typography.weights.bold, marginBottom: '1.5rem' }}>Secondhand Exposure Risks</h2>
                        <p>
                            Environmental Tobacco Smoke (ETS) is a confirmed Group 1 carcinogen. There is <strong>no risk-free level</strong> of exposure to secondhand smoke. Non-smokers who breathe secondhand smoke inhale many of the same toxic chemicals that smokers do.
                        </p>
                        <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                            <li style={{ marginBottom: '1rem' }}><strong>Pediatric Impact:</strong> Increased frequency of middle ear infections, severe asthma, and respiratory symptoms.</li>
                            <li style={{ marginBottom: '1rem' }}><strong>Adult Impact:</strong> Immediate adverse effects on the cardiovascular system and increased risk of lung cancer by 20-30%.</li>
                        </ul>
                    </section>

                    {/* Section 4 */}
                    <section style={{ marginBottom: '4rem' }}>
                        <h2 style={{ color: theme.colors.text, fontSize: '2rem', fontWeight: theme.typography.weights.bold, marginBottom: '1.5rem' }}>Clinical Timeline of Recovery</h2>
                        <p>
                            The human body possesses remarkable regenerative capabilities. Physiological improvements begin almost immediately following the final cigarette.
                        </p>
                        
                        <div style={{ position: 'relative', paddingLeft: '3rem', borderLeft: `2px dashed ${theme.colors.border}`, marginTop: '2.5rem' }}>
                            {[
                                { time: "20 Minutes", event: "Heart rate and blood pressure begin to normalize." },
                                { time: "12 Hours", event: "Carbon monoxide levels in the blood drop to normal levels." },
                                { time: "2-12 Weeks", event: "Circulation improves and lung function increases significantly." },
                                { time: "1-9 Months", event: "Coughing and shortness of breath decrease as cilia regain function." }
                            ].map((item, i) => (
                                <div key={i} style={{ marginBottom: '2.5rem', position: 'relative' }}>
                                    <div style={{ 
                                        position: 'absolute', 
                                        left: '-3.75rem', 
                                        top: '0', 
                                        width: '24px', 
                                        height: '24px', 
                                        background: theme.colors.surface, 
                                        border: `4px solid ${theme.colors.primary}`, 
                                        borderRadius: '50%',
                                        zIndex: 1
                                    }} />
                                    <h4 style={{ color: theme.colors.primary, fontWeight: 'bold', fontSize: '1rem', marginBottom: '0.25rem' }}>{item.time}</h4>
                                    <p style={{ margin: 0, fontSize: '1rem' }}>{item.event}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                </article>

                {/* Footer / CTA Section */}
                <div style={{ 
                    marginTop: '6rem', 
                    background: theme.colors.surface, 
                    borderRadius: theme.radii['2xl'], 
                    padding: '3.5rem', 
                    textAlign: 'center',
                    boxShadow: theme.shadows.premium,
                    border: `1px solid ${theme.colors.border}50`
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: theme.colors.primary, fontWeight: 'bold', marginBottom: '1rem' }}>
                        <ShieldCheck size={20} /> Verified Clinical Resource
                    </div>
                    <h2 style={{ fontSize: '2.25rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>Take Control of Your Health</h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                        Knowledge is the first step toward recovery. Use our diagnostic tools to assess your current health status and risk factors.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button 
                            onClick={() => navigate('/nicotine-test')}
                            style={{ 
                                background: theme.colors.primary, 
                                color: '#fff', 
                                border: 'none', 
                                padding: '1rem 2.5rem', 
                                borderRadius: theme.radii.lg, 
                                fontWeight: 'bold', 
                                fontSize: '1rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                boxShadow: theme.shadows.premium,
                                transition: theme.transitions.default
                            }}
                            className="cta-btn"
                        >
                            Nicotine Dependency Test <ArrowRight size={20} />
                        </button>
                        <button 
                            onClick={() => navigate('/community')}
                            style={{ 
                                background: 'transparent', 
                                color: theme.colors.text, 
                                border: `1.5px solid ${theme.colors.border}`, 
                                padding: '1rem 2.5rem', 
                                borderRadius: theme.radii.lg, 
                                fontWeight: 'bold', 
                                fontSize: '1rem',
                                cursor: 'pointer',
                                transition: theme.transitions.default
                            }}
                        >
                            Read Success Stories
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .cta-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 15px 30px rgba(15, 82, 186, 0.25) !important;
                }
                section h2 {
                    letter-spacing: -0.02em;
                }
                article p {
                    margin-bottom: 1.5rem;
                }
                @media (max-width: 992px) {
                    header h1 { fontSize: 2.5rem !important; }
                    header p { fontSize: 1.1rem !important; }
                }
                @media (max-width: 768px) {
                    header h1 { fontSize: 2rem !important; }
                    section h2 { fontSize: 1.5rem !important; }
                }
            `}</style>
        </div>
    );
};

export default SmokingAwareness;