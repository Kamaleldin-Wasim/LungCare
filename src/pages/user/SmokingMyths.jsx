import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, ShieldCheck, AlertCircle, CheckCircle2, ArrowRight, Info, BookOpen, Scale, ZapOff, ArrowLeft } from 'lucide-react';
import theme from '../../theme';

const SmokingMyths = () => {
    const navigate = useNavigate();

    useEffect(() => { 
        window.scrollTo(0, 0); 
    }, []);

    const MythFactCard = ({ myth, fact, detailedFact, source }) => (
        <div style={{ 
            background: theme.colors.surface, 
            borderRadius: theme.radii['3xl'], 
            overflow: 'hidden',
            boxShadow: theme.shadows.premium,
            border: `1px solid ${theme.colors.border}50`,
            marginBottom: '3rem'
        }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
                {/* Myth Side */}
                <div style={{ padding: '3rem', background: '#FFF5F5', borderRight: `1px solid ${theme.colors.border}30` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: theme.colors.error, marginBottom: '1.5rem' }}>
                        <AlertCircle size={20} />
                        <span style={{ fontWeight: 'bold', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Misconception</span>
                    </div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.extrabold, color: '#9B2C2C', lineHeight: 1.3 }}>"{myth}"</h3>
                </div>
                {/* Fact Side */}
                <div style={{ padding: '3rem', background: '#F0FFF4' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: theme.colors.success, marginBottom: '1.5rem' }}>
                        <CheckCircle2 size={20} />
                        <span style={{ fontWeight: 'bold', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Clinical Fact</span>
                    </div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.extrabold, color: '#22543D', marginBottom: '1rem', lineHeight: 1.3 }}>{fact}</h3>
                    <p style={{ fontSize: '1rem', color: '#276749', lineHeight: 1.7, margin: 0 }}>{detailedFact}</p>
                </div>
            </div>
            <div style={{ padding: '1.25rem 3rem', background: theme.colors.surface, borderTop: `1px solid ${theme.colors.border}30`, display: 'flex', alignItems: 'center', gap: '0.5rem', color: theme.colors.muted, fontSize: '0.8rem', fontWeight: 'bold' }}>
                <ShieldCheck size={14} /> Verified Source: {source}
            </div>
        </div>
    );

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 1.5rem 80px' }}>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                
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
                <header style={{ textAlign: 'center', marginBottom: '5rem' }}>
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
                        <Scale size={16} /> Evidence-Based Analysis
                    </div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem', lineHeight: 1.1 }}>Smoking Myths: Debunked</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.25rem', lineHeight: 1.6, maxWidth: '800px', margin: '0 auto' }}>
                        Correcting common misconceptions with verified clinical data to empower patients with the truth about tobacco and nicotine consumption.
                    </p>
                </header>

                {/* Myths Feed */}
                <section>
                    <MythFactCard 
                        myth="Occasional smoking is non-hazardous and doesn't affect long-term health."
                        fact="There is no clinically safe threshold for tobacco exposure."
                        detailedFact="Even one cigarette per day significantly increases the risk of coronary heart disease and stroke. The body reacts immediately with vascular inflammation and elevated blood pressure upon the first inhalation."
                        source="Centers for Disease Control (CDC)"
                    />
                    
                    <MythFactCard 
                        myth="Vaping is a 100% safe alternative to traditional cigarettes."
                        fact="Electronic delivery systems contain independent clinical risks."
                        detailedFact="While they lack tobacco, most e-cigarettes deliver highly concentrated nicotine and aerosols containing heavy metals (lead, nickel, tin) and flavorings linked to severe inflammatory lung disease."
                        source="American Lung Association"
                    />

                    <MythFactCard 
                        myth="The damage is already done after years of smoking; quitting now is futile."
                        fact="Physiological recovery begins within minutes of the final cigarette."
                        detailedFact="The risk of heart attack drops by 50% within just one year of cessation. Even those who quit after age 60 can extend their life expectancy and significantly reduce cancer risk profiles."
                        source="World Health Organization (WHO)"
                    />

                    <MythFactCard 
                        myth="Willpower is the only requirement for a successful cessation journey."
                        fact="Nicotine dependency is a complex biological addiction."
                        detailedFact="Clinical studies show that combining behavioral therapy with medical cessation aids (NRTs or prescriptions) increases the success rate by over 60% compared to 'cold turkey' attempts."
                        source="Mayo Clinic"
                    />
                </section>

                {/* Educational Deep Dive */}
                <div style={{ 
                    marginTop: '5rem', 
                    background: theme.colors.text, 
                    color: '#fff', 
                    padding: '4rem', 
                    borderRadius: theme.radii['3xl'], 
                    boxShadow: theme.shadows.premium,
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: theme.colors.primary }}>
                        <BookOpen size={24} />
                        <span style={{ fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Clinical Perspective</span>
                    </div>
                    <h2 style={{ fontSize: '2rem', fontWeight: theme.typography.weights.extrabold, marginBottom: '1.5rem', color: '#fff' }}>The Truth About 'Light' or 'Low-Tar' Options</h2>
                    <p style={{ opacity: 0.9, fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2.5rem' }}>
                        Many users believe switching to 'Light' or 'Filtered' cigarettes reduces their carcinogen intake. Clinical evidence reveals that smokers typically compensate by inhaling more deeply or smoking more cigarettes to maintain their nicotine levels, resulting in equivalent or even higher toxic exposure. The 'light' label is a marketing distinction, not a clinical one.
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: theme.colors.primary, fontWeight: 'bold' }}>
                        <ZapOff size={20} /> DO NOT BE MISLED BY BRANDING
                    </div>
                </div>

                {/* Final CTA */}
                <div style={{ marginTop: '6rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>Ready to Face the Truth?</h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        Use our clinical tools to get an honest assessment of your current health status and addiction level.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button 
                            onClick={() => navigate('/nicotine-test')}
                            style={{ 
                                background: theme.colors.primary, 
                                color: '#fff', 
                                border: 'none', 
                                padding: '1.25rem 3.5rem', 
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
                            Start Clinical Assessment <ArrowRight size={22} />
                        </button>
                        <button 
                            onClick={() => navigate('/doctors-and-centers')}
                            style={{ 
                                background: 'transparent', 
                                color: theme.colors.text, 
                                border: `1.5px solid ${theme.colors.border}`, 
                                padding: '1.25rem 3.5rem', 
                                borderRadius: theme.radii.full, 
                                fontWeight: 'bold', 
                                fontSize: '1.1rem',
                                cursor: 'pointer',
                                transition: theme.transitions.default
                            }}
                        >
                            Find Professional Help
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .cta-btn:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 40px rgba(15, 82, 186, 0.3) !important;
                }
                @media (max-width: 992px) {
                    header h1 { fontSize: 2.5rem !important; }
                    header p { fontSize: 1.1rem !important; }
                }
                @media (max-width: 768px) {
                    header h1 { fontSize: 2rem !important; }
                    .cta-btn { width: 100%; justify-content: center; }
                }
            `}</style>
        </div>
    );
};

export default SmokingMyths;