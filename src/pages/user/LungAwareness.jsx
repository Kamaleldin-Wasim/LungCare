import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldCheck, AlertTriangle, ArrowRight, BookOpen, Search, Layers, Crosshair, HeartPulse, ArrowLeft } from 'lucide-react';
import theme from '../../theme';

const LungAwareness = () => {
    const navigate = useNavigate();

    useEffect(() => { 
        window.scrollTo(0, 0); 
    }, []);

    const InfoCard = ({ title, text, icon: Icon }) => (
        <div style={{ 
            background: theme.colors.surface, 
            padding: '2.5rem', 
            borderRadius: theme.radii['2xl'], 
            boxShadow: theme.shadows.premium,
            border: `1px solid ${theme.colors.border}50`,
            flex: '1',
            minWidth: '280px'
        }}>
            <div style={{ color: theme.colors.primary, marginBottom: '1.25rem' }}>
                <Icon size={32} />
            </div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>{title}</h4>
            <p style={{ fontSize: '0.95rem', color: theme.colors.textSecondary, lineHeight: 1.6, margin: 0 }}>{text}</p>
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
                <header style={{ marginBottom: '5rem', textAlign: 'center' }}>
                    <div style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        background: theme.colors.secondaryLight, 
                        color: theme.colors.secondary, 
                        padding: '0.5rem 1.25rem', 
                        borderRadius: theme.radii.full, 
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        marginBottom: '1.5rem'
                    }}>
                        <Activity size={16} /> Pulmonary Oncology Series
                    </div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem', lineHeight: 1.1 }}>Oncology & Diagnostics</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.25rem', lineHeight: 1.6, maxWidth: '800px', margin: '0 auto' }}>
                        A comprehensive clinical guide to lung cancer pathology, diagnostic modalities, and the critical importance of early-stage screening.
                    </p>
                </header>

                <article style={{ color: theme.colors.textSecondary, lineHeight: 1.8, fontSize: '1.1rem' }}>
                    
                    {/* Section 1 */}
                    <section style={{ marginBottom: '5rem' }}>
                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
                            <div style={{ flex: 2, minWidth: '300px' }}>
                                <h2 style={{ color: theme.colors.text, fontSize: '2.25rem', fontWeight: theme.typography.weights.bold, marginBottom: '1.5rem' }}>Pulmonary Carcinogenesis</h2>
                                <p>
                                    Lung cancer is a biological process where malignant cells originate in the tissues of the lungs, typically within the cells lining the air passages. It is not a single disease but a complex of different pathological subtypes, each requiring a specific clinical approach.
                                </p>
                                <p>
                                    The primary mechanism involves repeated exposure to cellular irritants and carcinogens—most commonly tobacco smoke—which causes cumulative damage to the DNA of lung cells. Over time, these mutations allow cells to bypass normal regulatory mechanisms, leading to tumor formation.
                                </p>
                            </div>
                            <div style={{ flex: 1, minWidth: '250px', background: theme.colors.primary + '05', padding: '2rem', borderRadius: theme.radii.xl, border: `1px dashed ${theme.colors.primary}40` }}>
                                <h5 style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: '1rem' }}>Clinical Data</h5>
                                <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}><strong>85%</strong> of cases are linked to smoking.</p>
                                <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}><strong>Stage 1</strong> detection increases survival to 70-90%.</p>
                                <p style={{ fontSize: '0.9rem', margin: 0 }}><strong>Late-stage</strong> detection remains the primary mortality factor.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section style={{ marginBottom: '5rem' }}>
                        <h2 style={{ color: theme.colors.text, fontSize: '2.25rem', fontWeight: theme.typography.weights.bold, marginBottom: '2.5rem' }}>Pathological Classifications</h2>
                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                            <InfoCard 
                                title="Non-Small Cell (NSCLC)"
                                icon={Layers}
                                text="The most common type, accounting for 85% of cases. Includes Adenocarcinoma, Squamous Cell Carcinoma, and Large Cell Carcinoma. Typically grows and spreads slower than SCLC."
                            />
                            <InfoCard 
                                title="Small Cell (SCLC)"
                                icon={Crosshair}
                                text="A highly aggressive form of cancer that usually starts in the central airways. It is almost exclusively found in heavy smokers and tends to spread quickly to other parts of the body."
                            />
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section style={{ marginBottom: '5rem' }}>
                        <h2 style={{ color: theme.colors.text, fontSize: '2.25rem', fontWeight: theme.typography.weights.bold, marginBottom: '1.5rem' }}>Diagnostic Modalities</h2>
                        <p>
                            Early-stage lung cancer often presents as asymptomatic, making <strong>active screening</strong> the most effective tool for survival. Modern oncology utilizes several key diagnostic tools:
                        </p>
                        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[
                                { title: "Low-Dose CT (LDCT)", desc: "The gold standard for screening high-risk individuals. Uses 90% less radiation than conventional CT scans while identifying small nodules." },
                                { title: "Bronchoscopy", desc: "A minimally invasive procedure allowing specialists to visualize the airways and collect tissue samples for biopsy." },
                                { title: "Molecular Profiling", desc: "Advanced genetic testing of tumor tissue to identify specific mutations (like EGFR or ALK) for targeted therapies." }
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem', background: theme.colors.surface, borderRadius: theme.radii.lg, borderLeft: `4px solid ${theme.colors.secondary}` }}>
                                    <div style={{ color: theme.colors.secondary }}><Search size={20} /></div>
                                    <div>
                                        <h5 style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: '1rem', marginBottom: '0.25rem' }}>{item.title}</h5>
                                        <p style={{ margin: 0, fontSize: '0.95rem' }}>{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section style={{ marginBottom: '5rem' }}>
                        <div style={{ background: theme.colors.text, color: '#fff', padding: '3.5rem', borderRadius: theme.radii['3xl'], boxShadow: theme.shadows.premium }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: theme.colors.secondary }}>
                                <HeartPulse size={24} />
                                <span style={{ fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Modern Therapeutic Paradigm</span>
                            </div>
                            <h2 style={{ fontSize: '2rem', fontWeight: theme.typography.weights.extrabold, marginBottom: '1.5rem', color: '#fff' }}>Advances in Treatment</h2>
                            <p style={{ opacity: 0.9, fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                                The clinical landscape has shifted from purely cytotoxic chemotherapy toward <strong>Immunotherapy</strong> and <strong>Targeted Biologicals</strong>. These treatments utilize the body's own immune system to recognize and neutralize malignant cells with significantly fewer side effects than traditional therapies.
                            </p>
                            <button 
                                onClick={() => navigate('/doctors-and-centers')}
                                style={{ 
                                    background: theme.colors.secondary, 
                                    color: '#fff', 
                                    border: 'none', 
                                    padding: '0.875rem 2rem', 
                                    borderRadius: theme.radii.lg, 
                                    fontWeight: 'bold', 
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    transition: theme.transitions.default
                                }}
                            >
                                Locate Specialized Centers <ArrowRight size={18} />
                            </button>
                        </div>
                    </section>

                </article>

                {/* Clinical Disclaimer */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '2rem', background: theme.colors.primaryLight, borderRadius: theme.radii.xl, color: theme.colors.primary }}>
                    <ShieldCheck size={28} style={{ flexShrink: 0 }} />
                    <div>
                        <h6 style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Professional Clinical Advisory</h6>
                        <p style={{ fontSize: '0.9rem', margin: 0, opacity: 0.9, lineHeight: 1.6 }}>
                            This information is for clinical educational purposes and does not constitute medical diagnosis. If you are experiencing respiratory distress or persistent symptoms, seek immediate evaluation from a certified pulmonologist or oncologist.
                        </p>
                    </div>
                </div>

                {/* Final CTA */}
                <div style={{ marginTop: '5rem', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>Personalized Risk Analysis</h2>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                        Use our evidence-based risk analyzer to evaluate your respiratory health factors and determine if clinical screening is recommended.
                    </p>
                    <button 
                        onClick={() => navigate('/cancer-risk')}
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
                        Assess Clinical Risk Now <ArrowRight size={22} />
                    </button>
                </div>
            </div>

            <style>{`
                .cta-btn:hover {
                    transform: scale(1.05);
                    box-shadow: 0 20px 40px rgba(15, 82, 186, 0.3) !important;
                }
                article section h2 {
                    letter-spacing: -0.03em;
                }
                @media (max-width: 992px) {
                    header h1 { fontSize: 2.5rem !important; }
                    header p { fontSize: 1.1rem !important; }
                }
                @media (max-width: 768px) {
                    header h1 { fontSize: 2rem !important; }
                    section h2 { fontSize: 1.5rem !important; }
                    .cta-btn { width: 100%; justify-content: center; }
                }
            `}</style>
        </div>
    );
};

export default LungAwareness;