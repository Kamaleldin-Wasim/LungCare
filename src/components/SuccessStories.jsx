import React, { useState } from 'react';
import { Quote, Award, Clock, Heart } from 'lucide-react';
import theme from '../theme';

const SuccessStories = () => {
    const [allStories] = useState(() => {
        const staticStories = [
            {
                name: 'John Smith',
                time: '1 Year Smoke-Free',
                story: 'I quit smoking after 20 years, and this platform was a game-changer. The support and resources kept me motivated every step of the way.'
            },
            {
                name: 'Nour Ali',
                time: '6 Months Smoke-Free',
                story: 'This platform helped me quit smoking in just 6 months. I never thought it would be this easy or that I could feel this much better!'
            },
            {
                name: 'Mohamed Ahmed',
                time: '2 Months Smoke-Free',
                story: 'I was skeptical at first, but the progress tracking feature kept me motivated. I\'m proud of my achievement and my lungs feel great!'
            }
        ];

        const approvedStories = JSON.parse(localStorage.getItem('approved_stories') || '[]');
        return [...approvedStories, ...staticStories];
    });

    return (
        <section style={{ padding: '100px 0', background: theme.colors.background }} id="stories">
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                    <div style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '0.5rem', 
                        background: theme.colors.secondaryLight, 
                        color: theme.colors.secondary, 
                        padding: '0.5rem 1rem', 
                        borderRadius: theme.radii.full, 
                        fontSize: theme.typography.sizes.xs,
                        fontWeight: theme.typography.weights.bold,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '1rem'
                    }}>
                        <Heart size={16} fill="currentColor" /> Community Impact
                    </div>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>Success Stories</h2>
                    <p style={{ color: theme.colors.textSecondary, maxWidth: '600px', margin: '0 auto' }}>Join thousands of others who have transformed their lives through professional support and dedication.</p>
                </div>

                <div className="row g-4">
                    {allStories.map((story, i) => (
                        <div key={i} className="col-lg-4">
                            <div style={{
                                background: theme.colors.surface,
                                padding: '2.5rem',
                                borderRadius: theme.radii['2xl'],
                                boxShadow: theme.shadows. premium,
                                height: '100%',
                                position: 'relative',
                                border: `1px solid ${theme.colors.border}30`,
                                transition: theme.transitions.default
                            }} className="story-card">
                                <Quote 
                                    size={48} 
                                    style={{ 
                                        position: 'absolute', 
                                        top: '2rem', 
                                        right: '2rem', 
                                        color: theme.colors.primary, 
                                        opacity: 0.1 
                                    }} 
                                />
                                
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        background: theme.colors.secondaryLight,
                                        color: theme.colors.secondary,
                                        borderRadius: theme.radii.lg,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Award size={24} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.1rem', fontWeight: theme.typography.weights.bold, margin: 0 }}>{story.name}</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: theme.colors.secondary, fontSize: '0.8rem', fontWeight: 'bold', marginTop: '2px' }}>
                                            <Clock size={12} /> {story.time}
                                        </div>
                                    </div>
                                </div>

                                <p style={{ 
                                    color: theme.colors.textSecondary, 
                                    lineHeight: 1.7, 
                                    fontStyle: 'italic',
                                    fontSize: theme.typography.sizes.base,
                                    margin: 0
                                }}>
                                    "{story.story}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .story-card:hover {
                    transform: translateY(-8px);
                    border-color: ${theme.colors.secondary}50 !important;
                }
                @media (max-width: 992px) {
                    #stories { padding: 80px 0 !important; }
                    #stories h2 { fontSize: 2rem !important; }
                }
                @media (max-width: 768px) {
                    .story-card { padding: 1.5rem !important; }
                }
            `}</style>
        </section>
    );
};

export default SuccessStories;