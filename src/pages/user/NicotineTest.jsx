import React, { useState, useEffect } from 'react';
import { ChevronRight, RefreshCw, Award, AlertCircle, CheckCircle2, ShieldCheck, ArrowLeft } from 'lucide-react';
import theme from '../../theme';
import { useNavigate } from 'react-router-dom';

const NicotineTest = () => {
    const navigate = useNavigate();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [step, setStep] = useState(1);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const questions = [
        {
            q: "How soon after you wake up do you smoke your first cigarette?",
            options: [
                { text: "Within 5 minutes", points: 3 },
                { text: "6–30 minutes", points: 2 },
                { text: "31–60 minutes", points: 1 },
                { text: "After 60 minutes", points: 0 }
            ]
        },
        {
            q: "Do you find it difficult to refrain from smoking in places where it is forbidden?",
            options: [
                { text: "Yes, it's very hard", points: 1 },
                { text: "No, I can manage", points: 0 }
            ]
        },
        {
            q: "Which cigarette would you hate most to give up?",
            options: [
                { text: "The first one in the morning", points: 1 },
                { text: "Any other one", points: 0 }
            ]
        },
        {
            q: "How many cigarettes per day do you smoke?",
            options: [
                { text: "31 or more", points: 3 },
                { text: "21–30", points: 2 },
                { text: "11–20", points: 1 },
                { text: "10 or less", points: 0 }
            ]
        },
        {
            q: "Do you smoke more frequently during the first hours after waking than during the rest of the day?",
            options: [
                { text: "Yes", points: 1 },
                { text: "No", points: 0 }
            ]
        },
        {
            q: "Do you smoke even if you are so ill that you are in bed most of the day?",
            options: [
                { text: "Yes", points: 1 },
                { text: "No", points: 0 }
            ]
        }
    ];

    const handleAnswer = (points) => {
        setScore(score + points);
        if (step < questions.length) {
            setStep(step + 1);
        } else {
            setShowResult(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const getAnalysis = () => {
        if (score <= 2) return { level: "Very Low Dependence", color: theme.colors.success, advice: "You have a low physical dependence. Your main challenge might be behavioral habits rather than chemical addiction." };
        if (score <= 4) return { level: "Low to Moderate", color: theme.colors.primary, advice: "You have noticeable dependence. Quitting will require discipline and behavioral support tools." };
        if (score <= 6) return { level: "Moderate Dependence", color: theme.colors.warning, advice: "Consider Nicotine Replacement Therapy (NRT) like patches or gums to manage withdrawal effectively." };
        return { level: "High Dependence", color: theme.colors.error, advice: "We highly recommend consulting a healthcare provider for a structured cessation plan with medical support." };
    };

    const result = getAnalysis();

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
                        <ShieldCheck size={16} /> Clinical Assessment
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>Nicotine Dependency</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem' }}>Fagerström Test for Nicotine Dependence (FTND)</p>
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
                                <span style={{ fontWeight: theme.typography.weights.bold, color: theme.colors.primary, fontSize: theme.typography.sizes.sm }}>Question {step} of {questions.length}</span>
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
                                            onClick={() => handleAnswer(opt.points)}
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
                                            className="option-btn"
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
                                <Award size={54} />
                            </div>
                            <h4 style={{ color: theme.colors.textSecondary, fontWeight: theme.typography.weights.bold, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Your Assessment</h4>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: result.color, marginBottom: '2rem' }}>{result.level}</h2>
                            
                            <div style={{ 
                                background: theme.colors.background, 
                                padding: '2rem', 
                                borderRadius: theme.radii.xl, 
                                marginBottom: '3rem',
                                borderLeft: `6px solid ${result.color}`,
                                textAlign: 'left'
                            }}>
                                <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.6, color: theme.colors.textSecondary }}>{result.advice}</p>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                <button 
                                    onClick={() => { setStep(1); setScore(0); setShowResult(false); }}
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
                                    <RefreshCw size={18} /> Retake Test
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
                    <AlertCircle size={18} /> 
                    <span>This tool provides a clinical indicator and is not a substitute for professional medical diagnosis.</span>
                </div>
            </div>

            <style>{`
                .option-btn:hover {
                    border-color: ${theme.colors.primary} !important;
                    background: ${theme.colors.primaryLight}50 !important;
                    color: ${theme.colors.primary} !important;
                    transform: translateY(-2px);
                    box-shadow: ${theme.shadows.md};
                }
                .option-btn:hover .arrow-box {
                    background: ${theme.colors.primary} !important;
                    color: #fff !important;
                }
                @media (max-width: 992px) {
                    .assessment-header h1 { fontSize: 2rem !important; }
                    .assessment-header p { fontSize: 1rem !important; }
                }
                @media (max-width: 768px) {
                    .assessment-header h1 { fontSize: 1.75rem !important; }
                    .option-btn { padding: 1rem !important; }
                }
            `}</style>
        </div>
    );
};

export default NicotineTest;