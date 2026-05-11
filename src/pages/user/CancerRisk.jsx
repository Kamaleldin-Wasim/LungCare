import React, { useState, useEffect } from 'react';
import { Activity, Shield, AlertTriangle, CheckCircle2, ChevronRight, Info, RefreshCw, ArrowLeft, ShieldCheck } from 'lucide-react';
import theme from '../../theme';
import { useNavigate } from 'react-router-dom';

const CancerRisk = () => {
    const navigate = useNavigate();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [step, setStep] = useState(1);
    const [riskFactors, setRiskFactors] = useState([]);
    const [showResult, setShowResult] = useState(false);

    const questions = [
        {
            id: 'smoking',
            q: "Current Smoking Status",
            options: [
                { text: "Current heavy smoker (>20/day)", risk: 5 },
                { text: "Current moderate smoker (10-20/day)", risk: 3 },
                { text: "Current light smoker (<10/day)", risk: 2 },
                { text: "Former smoker", risk: 1 },
                { text: "Never smoked", risk: 0 }
            ]
        },
        {
            id: 'family',
            q: "Family History of Lung Cancer",
            options: [
                { text: "Immediate family member (Parent/Sibling)", risk: 3 },
                { text: "Extended family member", risk: 1 },
                { text: "No known family history", risk: 0 }
            ]
        },
        {
            id: 'exposure',
            q: "Environmental Exposure (Asbestos, Radon, etc.)",
            options: [
                { text: "High occupational exposure", risk: 4 },
                { text: "Occasional exposure", risk: 1 },
                { text: "No known exposure", risk: 0 }
            ]
        },
        {
            id: 'symptoms',
            q: "Are you experiencing a persistent cough or chest pain?",
            options: [
                { text: "Yes, frequently", risk: 4 },
                { text: "Occasionally", risk: 2 },
                { text: "No", risk: 0 }
            ]
        }
    ];

    const handleAnswer = (risk) => {
        setRiskFactors([...riskFactors, risk]);
        if (step < questions.length) {
            setStep(step + 1);
        } else {
            setShowResult(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const getRiskLevel = () => {
        const total = riskFactors.reduce((a, b) => a + b, 0);
        if (total >= 10) return { level: "Elevated Risk", color: theme.colors.error, desc: "Your cumulative risk factors are significant. We strongly advise a professional screening (Low-Dose CT) and consultation with a pulmonologist." };
        if (total >= 5) return { level: "Moderate Risk", color: theme.colors.warning, desc: "You have several risk factors. It is recommended to monitor symptoms closely and discuss these factors with your primary physician." };
        return { level: "Low Risk", color: theme.colors.success, desc: "Your risk factors are currently low. Maintaining a smoke-free lifestyle and avoiding environmental pollutants is key to long-term lung health." };
    };

    const result = getRiskLevel();

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 1.5rem 80px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                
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

                <div style={{ textAlign: 'center', marginBottom: '3rem' }} className="assessment-header">
                    <div style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        background: theme.colors.primaryLight, 
                        color: theme.colors.primary, 
                        padding: '0.5rem 1rem', 
                        borderRadius: theme.radii.full, 
                        fontSize: theme.typography.sizes.xs,
                        fontWeight: theme.typography.weights.bold,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '1rem'
                    }}>
                        <Shield size={16} /> Risk Analysis
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>Cancer Risk Assessment</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem' }}>Identify potential risk factors and receive clinical guidance.</p>
                </div>


                <div style={{ 
                    background: theme.colors.surface, 
                    borderRadius: theme.radii['2xl'], 
                    boxShadow: theme.shadows.premium, 
                    overflow: 'hidden',
                    border: `1px solid ${theme.colors.border}50`
                }}>
                    {!showResult ? (
                        <div>
                            <div style={{ 
                                padding: '1.5rem 2.5rem', 
                                borderBottom: `1px solid ${theme.colors.border}50`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                background: theme.colors.background
                            }}>
                                <span style={{ fontWeight: theme.typography.weights.bold, color: theme.colors.primary, fontSize: theme.typography.sizes.sm }}>Assessment {step} of {questions.length}</span>
                                <div style={{ width: '200px', height: '8px', background: theme.colors.border, borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ width: `${(step/questions.length)*100}%`, height: '100%', background: theme.colors.primary, transition: '0.5s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                                </div>
                            </div>

                            <div style={{ padding: '3.5rem 2.5rem' }}>
                                <h2 style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.bold, color: theme.colors.text, marginBottom: '2.5rem', lineHeight: 1.3 }}>
                                    {questions[step-1].q}
                                </h2>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {questions[step-1].options.map((opt, i) => (
                                        <button 
                                            key={i} 
                                            onClick={() => handleAnswer(opt.risk)}
                                            style={{ 
                                                textAlign: 'left',
                                                padding: '1.25rem 1.5rem',
                                                background: theme.colors.surface,
                                                border: `1.5px solid ${theme.colors.border}`,
                                                borderRadius: theme.radii.xl,
                                                fontSize: theme.typography.sizes.base,
                                                fontWeight: theme.typography.weights.semibold,
                                                color: theme.colors.text,
                                                cursor: 'pointer',
                                                transition: theme.transitions.default,
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center'
                                            }}
                                            className="risk-option-btn"
                                        >
                                            {opt.text}
                                            <div className="arrow-box" style={{ 
                                                width: '32px', 
                                                height: '32px', 
                                                borderRadius: '50%', 
                                                background: theme.colors.background,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: theme.colors.muted,
                                                transition: '0.2s'
                                            }}>
                                                <ChevronRight size={18} />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ padding: '4rem 3rem', textAlign: 'center' }}>
                            <div style={{ 
                                width: '100px', 
                                height: '100px', 
                                background: result.color + '15', 
                                color: result.color, 
                                borderRadius: theme.radii['2xl'], 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                margin: '0 auto 2rem',
                                boxShadow: `0 10px 20px ${result.color}20`
                            }}>
                                <Activity size={54} />
                            </div>
                            <h4 style={{ color: theme.colors.textSecondary, fontWeight: theme.typography.weights.bold, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Risk Profile Result</h4>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: result.color, marginBottom: '2rem' }}>{result.level}</h2>
                            
                            <div style={{ 
                                background: theme.colors.background, 
                                padding: '2rem', 
                                borderRadius: theme.radii.xl, 
                                marginBottom: '3rem',
                                borderLeft: `6px solid ${result.color}`,
                                textAlign: 'left'
                            }}>
                                <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.6, color: theme.colors.textSecondary }}>{result.desc}</p>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button 
                                    onClick={() => { setStep(1); setRiskFactors([]); setShowResult(false); }}
                                    style={{ 
                                        background: theme.colors.primary, 
                                        color: '#fff', 
                                        border: 'none', 
                                        padding: '1rem 2rem', 
                                        borderRadius: theme.radii.lg, 
                                        fontWeight: theme.typography.weights.bold, 
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        boxShadow: theme.shadows.premium
                                    }}
                                >
                                    <RefreshCw size={18} /> New Assessment
                                </button>
                                <button 
                                    onClick={() => navigate('/profile')}
                                    style={{ 
                                        background: theme.colors.surface, 
                                        color: theme.colors.text, 
                                        border: `1px solid ${theme.colors.border}`, 
                                        padding: '1rem 2rem', 
                                        borderRadius: theme.radii.lg, 
                                        fontWeight: theme.typography.weights.bold, 
                                        cursor: 'pointer'
                                    }}
                                >
                                    Finish
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '3rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: theme.colors.muted, fontSize: theme.typography.sizes.sm, justifyContent: 'center' }}>
                    <AlertTriangle size={18} /> 
                    <span>This assessment is for risk education only and does not constitute a medical diagnosis.</span>
                </div>
            </div>

            <style>{`
                .risk-option-btn:hover {
                    border-color: ${theme.colors.primary} !important;
                    background: ${theme.colors.primaryLight}50 !important;
                    color: ${theme.colors.primary} !important;
                    transform: translateY(-2px);
                    box-shadow: ${theme.shadows.md};
                }
                .risk-option-btn:hover .arrow-box {
                    background: ${theme.colors.primary} !important;
                    color: #fff !important;
                }
                @media (max-width: 992px) {
                    .assessment-header h1 { fontSize: 2rem !important; }
                    .assessment-header p { fontSize: 1rem !important; }
                }
                @media (max-width: 768px) {
                    .assessment-header h1 { fontSize: 1.75rem !important; }
                    .risk-option-btn { padding: 1rem !important; }
                }
            `}</style>
        </div>
    );
};

export default CancerRisk;