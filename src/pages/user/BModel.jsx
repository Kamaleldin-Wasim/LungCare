import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Wind, ShieldCheck, Activity, ArrowRight, 
    ArrowLeft, CheckCircle2, AlertCircle, Info,
    Zap, Heart, Microscope, BarChart3, Clock,
    ChevronDown, BookOpen
} from 'lucide-react';
import theme from '../../theme';

const BModel = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('healthy');
    const [selectedInsight, setSelectedInsight] = useState(0);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    const medicalInsights = [
        {
            title: "Cellular Regeneration",
            description: "Pulmonary cells have a natural capacity for repair once toxic exposure ceases. Cilia—the tiny hair-like structures—regain functionality within weeks.",
            icon: Microscope,
            stat: "90 Days",
            statLabel: "Initial Recovery"
        },
        {
            title: "Oxygen Saturation",
            description: "Smoking introduces carbon monoxide which binds to hemoglobin. Cessation allows for a 15% average increase in blood oxygen efficiency within 48 hours.",
            icon: Activity,
            stat: "+15%",
            statLabel: "O2 Efficiency"
        },
        {
            title: "Vascular Resilience",
            description: "Vessel walls lose elasticity due to chemical irritants. Recovery reduces the systemic workload on the cardiovascular system significantly.",
            icon: Heart,
            stat: "-50%",
            statLabel: "Cardiac Strain"
        }
    ];

    const impacts = [
        { id: 'inflammation', title: 'Chronic Inflammation', detail: 'Smoke particulates trigger a persistent immune response, leading to permanent scarring of the lung tissue (fibrosis).' },
        { id: 'cilia', title: 'Ciliary Paralysis', detail: 'Toxic chemicals paralyze the lungs self-cleaning mechanism, allowing mucus and pathogens to accumulate.' },
        { id: 'alveoli', title: 'Alveolar Collapse', detail: 'Long-term exposure destroys the delicate walls of air sacs, reducing the surface area available for gas exchange.' }
    ];

    const SectionHeader = ({ icon: Icon, title, subtitle }) => (
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                background: theme.colors.primaryLight + '50', 
                color: theme.colors.primary, 
                padding: '0.6rem 1.25rem', 
                borderRadius: theme.radii.full, 
                fontSize: '0.8rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1rem'
            }}>
                <Icon size={16} /> {subtitle}
            </div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0 }}>{title}</h2>
        </div>
    );

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 0 100px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                
                <header style={{ marginBottom: '6rem' }} className="bmodel-header">
                    <button 
                        onClick={() => navigate('/profile')}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: theme.colors.muted,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            marginBottom: '2rem',
                            padding: 0,
                            transition: '0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.color = theme.colors.primary}
                        onMouseOut={e => e.currentTarget.style.color = theme.colors.muted}
                    >
                        <ArrowLeft size={18} /> Return to Dashboard
                    </button>
                    <div className="row align-items-center g-4">
                        <div className="col-lg-7">
                            <h1 style={{ fontSize: '3.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, lineHeight: 1.1, marginBottom: '1.5rem' }} className="bmodel-title">
                                Clinical Respiratory <br/><span style={{ color: theme.colors.primary }}>Analysis Module</span>
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: theme.colors.textSecondary, lineHeight: 1.6, maxWidth: '600px' }}>
                                Explore a high-fidelity guided visualization of the human respiratory system. Understand the physiological transitions between optimal lung health and smoke-induced pathology.
                            </p>
                        </div>
                        <div className="col-lg-5">
                            <div style={{ background: theme.colors.surface, padding: '2rem', borderRadius: theme.radii.xl, border: `1px solid ${theme.colors.border}50`, boxShadow: theme.shadows.sm }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div style={{ background: theme.colors.primaryLight, color: theme.colors.primary, padding: '0.5rem', borderRadius: '50%' }}><BookOpen size={20} /></div>
                                    <h4 style={{ margin: 0, fontWeight: 'bold' }}>Educational Objective</h4>
                                </div>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: theme.colors.textSecondary, lineHeight: 1.5 }}>
                                    This module is designed to illustrate anatomical changes at the cellular and systemic levels, providing a foundation for clinical cessation strategies.
                                </p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* 2. Interactive Lung Visualization Section */}
                <section style={{ marginBottom: '8rem' }}>
                    <SectionHeader icon={Wind} title="Physiological Simulation" subtitle="Interactive Model" />
                    <div style={{ 
                        background: theme.colors.surface, 
                        borderRadius: theme.radii['3xl'], 
                        padding: '3rem', 
                        boxShadow: theme.shadows.premium,
                        border: `1px solid ${theme.colors.border}50`,
                        overflow: 'hidden'
                    }} className="bmodel-viz-card">
                        <div className="row align-items-center g-5">
                            <div className="col-lg-6 text-center">
                                {/* Anatomical Visualization UI */}
                                <div style={{ position: 'relative', display: 'inline-block' }}>
                                    <svg viewBox="0 0 200 300" style={{ width: '100%', maxWidth: '350px', height: 'auto' }}>
                                        {/* Background Lungs */}
                                        <path 
                                            d="M100,50 C110,50 120,60 120,80 L120,100 M100,50 C90,50 80,60 80,80 L80,100" 
                                            fill="none" stroke={theme.colors.border} strokeWidth="4" strokeLinecap="round"
                                        />
                                        
                                        {/* Left Lung */}
                                        <path 
                                            d="M90,100 C50,100 40,150 40,200 C40,260 90,280 90,260 Z" 
                                            fill={activeTab === 'healthy' ? '#E0F2FE' : '#475569'} 
                                            stroke={activeTab === 'healthy' ? theme.colors.primary : '#1E293B'} 
                                            strokeWidth="2"
                                            style={{ transition: '0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                        />
                                        {/* Right Lung */}
                                        <path 
                                            d="M110,100 C150,100 160,150 160,200 C160,260 110,280 110,260 Z" 
                                            fill={activeTab === 'healthy' ? '#E0F2FE' : '#475569'} 
                                            stroke={activeTab === 'healthy' ? theme.colors.primary : '#1E293B'} 
                                            strokeWidth="2"
                                            style={{ transition: '0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                        />

                                        {/* Disease spots (only if impacted) */}
                                        {activeTab === 'impacted' && (
                                            <g opacity="0.8">
                                                <circle cx="60" cy="180" r="8" fill="#1E293B" opacity="0.5" />
                                                <circle cx="140" cy="160" r="12" fill="#1E293B" opacity="0.4" />
                                                <circle cx="130" cy="220" r="6" fill="#1E293B" opacity="0.6" />
                                                <circle cx="70" cy="230" r="10" fill="#1E293B" opacity="0.4" />
                                            </g>
                                        )}
                                    </svg>

                                    {/* Interactive Toggles */}
                                    <div style={{ 
                                        position: 'absolute', 
                                        bottom: '0', 
                                        left: '50%', 
                                        transform: 'translateX(-50%)',
                                        display: 'flex',
                                        gap: '1rem',
                                        background: '#fff',
                                        padding: '0.5rem',
                                        borderRadius: theme.radii.full,
                                        boxShadow: theme.shadows.md,
                                        border: `1px solid ${theme.colors.border}50`
                                    }}>
                                        <button 
                                            onClick={() => setActiveTab('healthy')}
                                            style={{
                                                padding: '0.6rem 1.5rem',
                                                borderRadius: theme.radii.full,
                                                border: 'none',
                                                background: activeTab === 'healthy' ? theme.colors.primary : 'transparent',
                                                color: activeTab === 'healthy' ? '#fff' : theme.colors.textSecondary,
                                                fontWeight: 'bold',
                                                fontSize: '0.85rem',
                                                cursor: 'pointer',
                                                transition: '0.3s'
                                            }}
                                        >Healthy</button>
                                        <button 
                                            onClick={() => setActiveTab('impacted')}
                                            style={{
                                                padding: '0.6rem 1.5rem',
                                                borderRadius: theme.radii.full,
                                                border: 'none',
                                                background: activeTab === 'impacted' ? '#1E293B' : 'transparent',
                                                color: activeTab === 'impacted' ? '#fff' : theme.colors.textSecondary,
                                                fontWeight: 'bold',
                                                fontSize: '0.85rem',
                                                cursor: 'pointer',
                                                transition: '0.3s'
                                            }}
                                        >Impacted</button>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', color: theme.colors.text }}>
                                    {activeTab === 'healthy' ? 'Optimal Pulmonary Function' : 'Pathological Degradation'}
                                </h3>
                                <p style={{ fontSize: '1.1rem', color: theme.colors.textSecondary, lineHeight: 1.7, marginBottom: '2.5rem' }}>
                                    {activeTab === 'healthy' 
                                        ? "A healthy respiratory system exhibits clear bronchial pathways, high alveolar elasticity, and efficient gas exchange. The tissue appears pink and resilient, with a fully functional ciliary clearance system."
                                        : "Prolonged exposure to toxins causes hyperpigmentation (anthracosis), reduced elasticity, and significant accumulation of tar. The structural integrity of the air sacs is compromised, leading to permanent functional loss."
                                    }
                                </p>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {(activeTab === 'healthy' ? ['Efficient O2 Exchange', 'Flexible Tissue', 'Clear Airways'] : ['Alveolar Destruction', 'Tar Accumulation', 'Inflamed Airways']).map((point, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: theme.colors.text, fontWeight: 'bold' }}>
                                            {activeTab === 'healthy' 
                                                ? <CheckCircle2 size={20} color={theme.colors.success} />
                                                : <AlertCircle size={20} color={theme.colors.error} />
                                            }
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. Key Medical Insights Section */}
                <section style={{ marginBottom: '8rem' }}>
                    <SectionHeader icon={Activity} title="Clinical Insights" subtitle="Biological Metrics" />
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {medicalInsights.map((insight, i) => (
                            <div 
                                key={i} 
                                onMouseEnter={() => setSelectedInsight(i)}
                                style={{ 
                                    background: theme.colors.surface, 
                                    padding: '2.5rem', 
                                    borderRadius: theme.radii['2xl'], 
                                    border: `1px solid ${selectedInsight === i ? theme.colors.primary : theme.colors.border}50`,
                                    boxShadow: selectedInsight === i ? theme.shadows.premium : theme.shadows.sm,
                                    transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    cursor: 'default',
                                    transform: selectedInsight === i ? 'translateY(-10px)' : 'none'
                                }}
                            >
                                <div style={{ 
                                    width: '50px', 
                                    height: '50px', 
                                    background: theme.colors.primaryLight, 
                                    color: theme.colors.primary, 
                                    borderRadius: theme.radii.lg, 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    marginBottom: '1.5rem'
                                }}>
                                    <insight.icon size={24} />
                                </div>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: theme.colors.text }}>{insight.title}</h4>
                                <p style={{ fontSize: '0.95rem', color: theme.colors.textSecondary, lineHeight: 1.6, marginBottom: '2rem' }}>{insight.description}</p>
                                <div style={{ borderTop: `1px solid ${theme.colors.border}30`, paddingTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ fontSize: '1.75rem', fontWeight: 'extrabold', color: theme.colors.primary }}>{insight.stat}</div>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: theme.colors.muted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{insight.statLabel}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 4. Smoking Impact Explanation Section */}
                <section style={{ marginBottom: '8rem' }}>
                    <div style={{ background: '#1E293B', color: '#fff', borderRadius: theme.radii['3xl'], padding: '5rem 4rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}><Zap size={300} /></div>
                        <div className="row align-items-center">
                            <div className="col-lg-5">
                                <span style={{ color: theme.colors.primary, fontWeight: 'bold', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '1rem', display: 'block' }}>Pathological Deep-Dive</span>
                                <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, marginBottom: '1.5rem' }}>How Inhalation Damages Anatomy</h2>
                                <p style={{ opacity: 0.8, lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '3rem' }}>
                                    Combustion releases over 7,000 chemicals. These compounds cause immediate vascular constriction and a cascading inflammatory response across the respiratory tree.
                                </p>
                                <button 
                                    onClick={() => navigate('/cancer-risk')}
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
                                        gap: '0.75rem'
                                    }}
                                >
                                    Analyze Your Specific Risk <ArrowRight size={18} />
                                </button>
                            </div>
                            <div className="col-lg-7">
                                <div style={{ display: 'grid', gap: '1.5rem' }}>
                                    {impacts.map((impact) => (
                                        <div key={impact.id} style={{ background: 'rgba(255,255,255,0.05)', padding: '2rem', borderRadius: theme.radii.xl, border: '1px solid rgba(255,255,255,0.1)' }}>
                                            <h5 style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: '0.5rem' }}>{impact.title}</h5>
                                            <p style={{ margin: 0, opacity: 0.7, fontSize: '0.95rem', lineHeight: 1.5 }}>{impact.detail}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. Health Improvement / Recovery Insights Section */}
                <section style={{ marginBottom: '8rem' }}>
                    <SectionHeader icon={Clock} title="The Healing Timeline" subtitle="Recovery Milestones" />
                    <div style={{ position: 'relative', padding: '2rem 0' }}>
                        <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: theme.colors.border, transform: 'translateX(-50%)', opacity: 0.3 }} className="d-none d-lg-block" />
                        
                        {[
                            { time: "20 Minutes", event: "Blood pressure and heart rate return to normal levels as nicotine levels drop.", icon: Heart },
                            { time: "12 Hours", event: "Carbon monoxide levels in the bloodstream drop to normal, increasing O2 saturation.", icon: Activity },
                            { time: "3 Months", event: "Lung function begins to improve; coughing and shortness of breath decrease.", icon: Wind },
                            { time: "1 Year", event: "Risk of coronary heart disease is about half that of a continuing smoker.", icon: ShieldCheck }
                        ].map((milestone, i) => (
                            <div key={i} className="row mb-5 align-items-center">
                                <div className={`col-lg-5 ${i % 2 === 0 ? 'text-lg-end' : 'order-lg-2'}`}>
                                    <h4 style={{ color: theme.colors.primary, fontWeight: 'extrabold', fontSize: '1.5rem', marginBottom: '0.5rem' }}>{milestone.time}</h4>
                                    <p style={{ color: theme.colors.textSecondary, fontSize: '1rem', margin: 0 }}>{milestone.event}</p>
                                </div>
                                <div className="col-lg-2 text-center position-relative z-index-1">
                                    <div style={{ 
                                        width: '60px', 
                                        height: '60px', 
                                        background: '#fff', 
                                        color: theme.colors.primary, 
                                        borderRadius: '50%', 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'center', 
                                        margin: '0 auto',
                                        boxShadow: theme.shadows.md,
                                        border: `2px solid ${theme.colors.primaryLight}`
                                    }}>
                                        <milestone.icon size={28} />
                                    </div>
                                </div>
                                <div className="col-lg-5" />
                            </div>
                        ))}
                    </div>
                </section>

                {/* 6. Summary / Takeaway Section */}
                <section style={{ textAlign: 'center' }}>
                    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
                        <div style={{ color: theme.colors.success, marginBottom: '1.5rem' }}><ShieldCheck size={64} /></div>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem' }}>Actionable Next Steps</h2>
                        <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '3rem' }}>
                            The physiological data is clear: cessation triggers an immediate systemic recovery sequence. By understanding these biological shifts, you can better navigate the journey to complete pulmonary health.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button 
                                onClick={() => navigate('/quit-programs')}
                                style={{
                                    background: theme.colors.primary,
                                    color: '#fff',
                                    border: 'none',
                                    padding: '1.25rem 2.5rem',
                                    borderRadius: theme.radii.lg,
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: theme.shadows.premium,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem'
                                }}
                            >Explore Quit Programs <ArrowRight size={20} /></button>
                            <button 
                                onClick={() => navigate('/profile')}
                                style={{
                                    background: 'transparent',
                                    color: theme.colors.text,
                                    border: `1.5px solid ${theme.colors.border}`,
                                    padding: '1.25rem 2.5rem',
                                    borderRadius: theme.radii.lg,
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >Return to Dashboard</button>
                        </div>
                    </div>
                </section>

            </div>
            <style>{`
                @media (max-width: 992px) {
                    .bmodel-header { marginBottom: 3rem !important; }
                    .bmodel-title { fontSize: 2.5rem !important; }
                    .bmodel-viz-card { padding: 2rem !important; }
                }
                @media (max-width: 768px) {
                    .bmodel-title { fontSize: 2rem !important; }
                    .bmodel-viz-card h3 { fontSize: 1.4rem !important; }
                }
            `}</style>
        </div>
    );
};

export default BModel;