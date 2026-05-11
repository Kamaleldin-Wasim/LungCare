import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, UserCircle2, MessageSquareQuote, Inbox, RefreshCw, Clock, ShieldCheck, ArrowLeft } from 'lucide-react';
import Swal from 'sweetalert2';
import theme from '../../theme';

const StoriesManagement = () => {
    const navigate = useNavigate();
    const loadPending = useCallback(() => {
        const savedPending = JSON.parse(localStorage.getItem('pending_stories') || '[]');
        return savedPending;
    }, []);

    const [pendingStories, setPendingStories] = useState(() => loadPending());

    useEffect(() => {
        const handleFocus = () => {
            setPendingStories(loadPending());
        };
        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, [loadPending]);

    const handleAction = (id, action) => {
        const isAccept = action === 'accept';

        Swal.fire({
            title: 'Moderation Action',
            text: `Are you sure you want to ${action} this community story?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: isAccept ? theme.colors.success : theme.colors.error,
            cancelButtonColor: theme.colors.muted,
            confirmButtonText: `Yes, ${action}`,
            customClass: { popup: 'swal-custom-popup' }
        }).then((result) => {
            if (result.isConfirmed) {
                const storyToProcess = pendingStories.find(s => s.id === id);

                if (isAccept) {
                    const approvedStories = JSON.parse(localStorage.getItem('approved_stories') || '[]');
                    const newApprovedStory = {
                        name: storyToProcess.author,
                        time: "Recently",
                        story: storyToProcess.content
                    };
                    localStorage.setItem('approved_stories', JSON.stringify([newApprovedStory, ...approvedStories]));
                }

                const updatedPending = pendingStories.filter(story => story.id !== id);
                localStorage.setItem('pending_stories', JSON.stringify(updatedPending));
                setPendingStories(updatedPending);

                Swal.fire({
                    title: isAccept ? 'Story Published' : 'Story Rejected',
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false,
                    customClass: { popup: 'swal-custom-popup' }
                });
            }
        });
    };

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 2rem 80px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                
                <button 
                    onClick={() => navigate('/admin')}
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
                    <ArrowLeft size={16} /> Back to Admin Home
                </button>
                <div style={{ 
                    marginBottom: '3rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0 }}>Content Moderation</h1>
                        <p style={{ color: theme.colors.textSecondary, marginTop: '0.5rem', fontSize: '1.1rem' }}>Review and approve community success stories for global publication.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button 
                            onClick={() => setPendingStories(loadPending())} 
                            style={{ 
                                background: theme.colors.surface, 
                                border: `1px solid ${theme.colors.border}`,
                                borderRadius: theme.radii.lg,
                                width: '48px',
                                height: '48px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyCenter: 'center',
                                cursor: 'pointer',
                                color: theme.colors.primary,
                                transition: theme.transitions.default,
                                boxShadow: theme.shadows.sm
                            }}
                            className="refresh-btn"
                        >
                            <RefreshCw size={20} style={{ margin: 'auto' }} />
                        </button>
                        <div style={{ 
                            background: theme.colors.primaryLight, 
                            color: theme.colors.primary, 
                            padding: '0.75rem 1.5rem', 
                            borderRadius: theme.radii.lg, 
                            fontWeight: 'bold',
                            fontSize: '0.9rem',
                            border: `1px solid ${theme.colors.primary}20`
                        }}>
                            {pendingStories.length} Pending Requests
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    {pendingStories.length > 0 ? (
                        pendingStories.map((story) => (
                            <div className="col-md-6 col-xl-4" key={story.id}>
                                <div style={{ 
                                    background: theme.colors.surface, 
                                    borderRadius: theme.radii['2xl'], 
                                    boxShadow: theme.shadows.premium,
                                    padding: '2.5rem',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    border: `1px solid ${theme.colors.border}50`,
                                    transition: theme.transitions.default,
                                    position: 'relative'
                                }} className="story-card">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: `1px solid ${theme.colors.border}30`, paddingBottom: '1.5rem' }}>
                                        <div style={{ width: '50px', height: '50px', background: theme.colors.secondaryLight, color: theme.colors.secondary, borderRadius: theme.radii.lg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <UserCircle2 size={28} />
                                        </div>
                                        <div>
                                            <h5 style={{ fontWeight: theme.typography.weights.bold, margin: 0, color: theme.colors.text }}>{story.author}</h5>
                                            <div style={{ fontSize: '0.8rem', color: theme.colors.textSecondary, display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', fontWeight: 'bold' }}>
                                                <Clock size={12} /> {story.time}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div style={{ position: 'relative', flexGrow: 1, marginBottom: '2.5rem' }}>
                                        <MessageSquareQuote style={{ color: theme.colors.primary, opacity: 0.1, position: 'absolute', top: '-10px', left: '-10px' }} size={48} />
                                        <p style={{ 
                                            color: theme.colors.textSecondary, 
                                            lineHeight: '1.8', 
                                            fontSize: '1rem', 
                                            margin: 0, 
                                            position: 'relative', 
                                            zIndex: 1,
                                            fontStyle: 'italic'
                                        }}>
                                            "{story.content}"
                                        </p>
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem', paddingTop: '1.5rem', borderTop: `1px solid ${theme.colors.border}30` }}>
                                        <button 
                                            onClick={() => handleAction(story.id, 'accept')}
                                            style={{ 
                                                flex: 2, 
                                                background: theme.colors.primary, 
                                                color: '#fff', 
                                                border: 'none', 
                                                padding: '0.875rem', 
                                                borderRadius: theme.radii.lg, 
                                                fontWeight: 'bold', 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'center', 
                                                gap: '0.5rem',
                                                cursor: 'pointer',
                                                boxShadow: theme.shadows.premium,
                                                transition: theme.transitions.default
                                            }}
                                        >
                                            <CheckCircle size={18} /> Approve
                                        </button>
                                        <button 
                                            onClick={() => handleAction(story.id, 'reject')}
                                            style={{ 
                                                flex: 1, 
                                                background: theme.colors.background, 
                                                color: theme.colors.error, 
                                                border: `1px solid ${theme.colors.error}30`, 
                                                padding: '0.875rem', 
                                                borderRadius: theme.radii.lg, 
                                                fontWeight: 'bold', 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                justifyContent: 'center', 
                                                gap: '0.5rem',
                                                cursor: 'pointer',
                                                transition: theme.transitions.default
                                            }}
                                        >
                                            <XCircle size={18} /> Reject
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-12">
                            <div style={{ 
                                textAlign: 'center', 
                                padding: '100px 2rem', 
                                background: theme.colors.surface, 
                                borderRadius: theme.radii['2xl'],
                                border: `2px dashed ${theme.colors.border}`,
                                color: theme.colors.textSecondary,
                                boxShadow: theme.shadows. premium
                            }}>
                                <Inbox size={64} style={{ opacity: 0.1, marginBottom: '1.5rem' }} />
                                <h3 style={{ fontWeight: theme.typography.weights.extrabold, color: theme.colors.text }}>Inbox Clear</h3>
                                <p style={{ fontSize: '1.1rem' }}>There are no pending stories to review at the moment. All systems optimal.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                .story-card:hover {
                    transform: translateY(-8px);
                    border-color: ${theme.colors.primary}30 !important;
                }
                .refresh-btn:hover {
                    transform: rotate(180deg);
                    background: ${theme.colors.background} !important;
                }
                .swal-custom-popup {
                    border-radius: ${theme.radii['2xl']} !important;
                    font-family: ${theme.typography.fontFamily} !important;
                }
            `}</style>
        </div>
    );
};

export default StoriesManagement;