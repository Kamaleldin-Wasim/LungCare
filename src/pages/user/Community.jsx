import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { MessageSquare, Heart, Share2, Send, ShieldCheck, UserCircle2, Clock, Quote, ArrowLeft } from 'lucide-react';
import theme from '../../theme';

const Community = () => {
    const navigate = useNavigate();
    const loadApprovedStories = () => {
        const approved = JSON.parse(localStorage.getItem('approved_stories') || '[]');
        const formattedApproved = approved.map(s => ({
            id: Math.random(),
            user: s.name,
            time: "Verified Story",
            content: s.story,
            likes: Math.floor(Math.random() * 20) + 5,
            category: "Success Story"
        }));

        const defaultPosts = [
            {
                id: 999,
                user: "Sara Ali",
                time: "5 hours ago",
                content: "Does anyone have tips for dealing with morning cravings? The coffee ritual is the hardest part.",
                likes: 5,
                category: "Support"
            }
        ];

        return [...formattedApproved, ...defaultPosts];
    };

    const [posts] = useState(() => loadApprovedStories());
    const [newPost, setNewPost] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handlePostSubmit = (e) => {
        e.preventDefault();
        if (!newPost.trim()) return;

        const storyForAdmin = {
            id: Date.now(),
            author: "User_" + Math.floor(Math.random() * 1000),
            content: newPost,
            time: new Date().toLocaleDateString()
        };

        const pendingStories = JSON.parse(localStorage.getItem('pending_stories') || '[]');
        localStorage.setItem('pending_stories', JSON.stringify([storyForAdmin, ...pendingStories]));

        setNewPost("");

        Swal.fire({
            title: 'Under Review',
            text: 'Your contribution has been sent for clinical moderation. It will appear once verified.',
            icon: 'info',
            confirmButtonColor: theme.colors.primary,
            customClass: { popup: 'swal-custom-popup' }
        });
    };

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

                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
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
                        <Heart size={16} fill="currentColor" /> Support Network
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>Community Stories</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem' }}>Connect with others on their journey to better lung health.</p>
                </div>

                {/* Post Composition */}
                <div style={{ 
                    background: theme.colors.surface, 
                    borderRadius: theme.radii['2xl'], 
                    padding: '2.5rem', 
                    boxShadow: theme.shadows.premium, 
                    marginBottom: '3rem',
                    border: `1px solid ${theme.colors.border}50`
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '40px', height: '40px', background: theme.colors.primaryLight, color: theme.colors.primary, borderRadius: theme.radii.lg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <MessageSquare size={20} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: theme.typography.weights.bold, margin: 0 }}>Share Your Experience</h3>
                    </div>
                    <form onSubmit={handlePostSubmit}>
                        <textarea
                            style={{ 
                                width: '100%', 
                                padding: '1.25rem', 
                                borderRadius: theme.radii.xl, 
                                border: `1.5px solid ${theme.colors.border}`, 
                                background: theme.colors.background,
                                minHeight: '120px',
                                resize: 'none',
                                fontSize: '1rem',
                                marginBottom: '1.5rem',
                                transition: theme.transitions.default
                            }}
                            placeholder="Inspire the community with your story or ask for support..."
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                        ></textarea>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: theme.colors.textSecondary, fontSize: '0.8rem', fontWeight: 'bold' }}>
                                <ShieldCheck size={16} /> Moderated Community
                            </div>
                            <button style={{ 
                                background: theme.colors.primary, 
                                color: '#fff', 
                                border: 'none', 
                                padding: '0.75rem 2rem', 
                                borderRadius: theme.radii.lg, 
                                fontWeight: 'bold', 
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                boxShadow: theme.shadows.premium
                            }}>
                                <Send size={18} /> Publish Story
                            </button>
                        </div>
                    </form>
                </div>

                {/* Feed Section */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Verified Feed</h4>
                    
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <div key={post.id} style={{ 
                                background: theme.colors.surface, 
                                borderRadius: theme.radii['2xl'], 
                                padding: '2.5rem', 
                                boxShadow: theme.shadows.premium,
                                border: `1px solid ${theme.colors.border}50`,
                                position: 'relative'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div style={{ 
                                        width: '48px', 
                                        height: '48px', 
                                        background: theme.colors.background, 
                                        color: theme.colors.primary, 
                                        borderRadius: theme.radii.lg, 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        justifyContent: 'center',
                                        fontSize: '1.25rem',
                                        fontWeight: 'bold',
                                        border: `1px solid ${theme.colors.border}`
                                    }}>
                                        {post.user.charAt(0)}
                                    </div>
                                    <div>
                                        <h6 style={{ fontSize: '1.1rem', fontWeight: theme.typography.weights.bold, margin: 0 }}>{post.user}</h6>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '2px' }}>
                                            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: theme.colors.primary, background: theme.colors.primaryLight, padding: '2px 8px', borderRadius: theme.radii.full }}>{post.category}</span>
                                            <span style={{ fontSize: '0.75rem', color: theme.colors.textSecondary, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Clock size={12} /> {post.time}
                                            </span>
                                        </div>
                                    </div>
                                    <Quote size={32} style={{ position: 'absolute', top: '2.5rem', right: '2.5rem', color: theme.colors.primary, opacity: 0.1 }} />
                                </div>
                                <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: theme.colors.textSecondary, margin: 0 }}>
                                    "{post.content}"
                                </p>
                                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem', borderTop: `1px solid ${theme.colors.border}30`, paddingTop: '1.5rem' }}>
                                    <button style={{ background: 'none', border: 'none', color: theme.colors.textSecondary, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold', transition: '0.2s' }} className="action-btn">
                                        <Heart size={18} /> {post.likes} <span style={{ fontWeight: 'normal' }}>Likes</span>
                                    </button>
                                    <button style={{ background: 'none', border: 'none', color: theme.colors.textSecondary, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold', transition: '0.2s' }} className="action-btn">
                                        <Share2 size={18} /> <span style={{ fontWeight: 'normal' }}>Share</span>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '4rem', color: theme.colors.muted }}>
                            No stories approved yet. Be the first to share your journey!
                        </div>
                    )}
                </div>
            </div>

            <style>{`
                textarea:focus {
                    border-color: ${theme.colors.primary} !important;
                    outline: none;
                    background: #fff !important;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                }
                .action-btn:hover {
                    color: ${theme.colors.primary} !important;
                }
                .swal-custom-popup {
                    border-radius: ${theme.radii['2xl']} !important;
                    font-family: ${theme.typography.fontFamily} !important;
                }
            `}</style>
        </div>
    );
};

export default Community;