import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import theme from '../theme';

const Education = () => {
    const navigate = useNavigate();

    const tools = [
        { title: "Oncology Risk Assessment", path: "/cancer-risk" },
        { title: "Nicotine Dependency Analyzer", path: "/nicotine-test" },
        { title: "Respiratory Habit Monitor", path: "/smoking-counter" }
    ];

    return (
        <section id="education" style={{ padding: '120px 0', background: theme.colors.surface }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div className="row align-items-center g-5">
                    <div className="col-lg-6">
                        <h2 style={{ fontSize: '2.75rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1.5rem' }}>Proactive Diagnostic Tools</h2>
                        <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '3rem' }}>
                            Access clinically-validated screening tools and trackers from any device. Our algorithms provide instant preliminary assessments to help you make informed decisions.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            {tools.map((tool, idx) => (
                                <div 
                                    key={idx}
                                    onClick={() => navigate(tool.path)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '1.5rem 2rem',
                                        background: '#fff',
                                        borderRadius: theme.radii.xl,
                                        cursor: 'pointer',
                                        transition: theme.transitions.default,
                                        border: `1.5px solid ${theme.colors.border}40`,
                                        boxShadow: theme.shadows.sm
                                    }}
                                    className="tool-card"
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ color: theme.colors.primary }}><CheckCircle2 size={24} /></div>
                                        <span style={{ fontWeight: 'bold', fontSize: '1.1rem', color: theme.colors.text }}>{tool.title}</span>
                                    </div>
                                    <ArrowRight size={20} color={theme.colors.muted} />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div style={{ 
                            background: theme.colors.surface, 
                            padding: '3rem', 
                            borderRadius: theme.radii['3xl'],
                            border: `1px solid ${theme.colors.border}50`,
                            boxShadow: theme.shadows.premium
                        }}>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.extrabold, marginBottom: '2rem', color: theme.colors.text }}>Clinical Knowledge Library</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {[
                                    { title: "Pulmonary Oncology Awareness", path: "/education/lung-cancer", color: theme.colors.secondary },
                                    { title: "Tobacco Pathology Guide", path: "/education/smoking-awareness", color: theme.colors.primary },
                                    { title: "Medical Myths & Evidence", path: "/education/myths-facts", color: "#F59E0B" }
                                ].map((item, i) => (
                                    <div 
                                        key={i}
                                        onClick={() => navigate(item.path)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            padding: '1.25rem 1.5rem',
                                            background: theme.colors.background,
                                            borderRadius: theme.radii.xl,
                                            cursor: 'pointer',
                                            transition: theme.transitions.default,
                                            borderLeft: `4px solid ${item.color}`
                                        }}
                                        className="knowledge-card"
                                    >
                                        <span style={{ fontWeight: 'bold', color: theme.colors.text }}>{item.title}</span>
                                        <ArrowRight size={18} color={theme.colors.muted} />
                                    </div>
                                ))}
                            </div>
                            
                            <div style={{ marginTop: '3rem', padding: '1.5rem', background: theme.colors.primaryLight, borderRadius: theme.radii.lg, textAlign: 'center' }}>
                                <p style={{ fontSize: '0.9rem', color: theme.colors.primary, fontWeight: 'bold', margin: 0 }}>Get started with our quit programs.</p>
                                <button 
                                    onClick={() => navigate('/quit-programs')}
                                    style={{
                                        marginTop: '1rem',
                                        background: theme.colors.primary,
                                        color: '#fff',
                                        border: 'none',
                                        padding: '0.75rem 2rem',
                                        borderRadius: theme.radii.lg,
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >Quit Programs</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .tool-card:hover {
                    border-color: ${theme.colors.primary} !important;
                    transform: translateX(10px);
                }
                @media (max-width: 992px) {
                    #education { padding: 80px 0 !important; }
                    #education h2 { fontSize: 2.25rem !important; }
                }
                @media (max-width: 768px) {
                    #education h2 { fontSize: 1.85rem !important; }
                    .tool-card { padding: 1.25rem 1.5rem !important; }
                    .tool-card span { fontSize: 1rem !important; }
                }
            `}</style>
        </section>
    );
};

export default Education;