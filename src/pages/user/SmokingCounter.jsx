import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
    Calendar, Clock, DollarSign, Ban, RefreshCw, Trophy, 
    Zap, Heart, ShieldCheck, ArrowRight, ArrowLeft, 
    TrendingUp, Award, Activity, BellRing, Sparkles,
    CheckCircle2, AlertCircle, Info, Timer, Wind
} from 'lucide-react';
import theme from '../../theme';
import Swal from 'sweetalert2';

const SmokingCounter = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState(() => {
        const saved = localStorage.getItem('smokingData');
        return saved ? JSON.parse(saved) : {
            quitDate: '',
            pricePerPack: '',
            cigarettesPerPack: '20',
            cigarettesPerDay: ''
        };
    });
    const [hasData, setHasData] = useState(() => !!localStorage.getItem('smokingData'));
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [stats, setStats] = useState({ moneySaved: 0, cigarettesAvoided: 0, lifeRegained: '0h' });
    const [healthProgress, setHealthProgress] = useState(0);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    useEffect(() => {
        if (!hasData || !userData.quitDate) return;
        
        const updateStats = () => {
            const now = new Date();
            const start = new Date(userData.quitDate);
            const diffInMs = now - start;
            
            if (diffInMs <= 0) {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const diffInSecs = Math.floor(diffInMs / 1000);
            const days = Math.floor(diffInSecs / (24 * 3600));
            const hours = Math.floor((diffInSecs % (24 * 3600)) / 3600);
            const minutes = Math.floor((diffInSecs % 3600) / 60);
            const seconds = diffInSecs % 60;
            
            setTimeLeft({ days, hours, minutes, seconds });
            
            const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
            const pricePerCigarette = (userData.pricePerPack || 0) / (userData.cigarettesPerPack || 20);
            const savedMoney = (diffInDays * (userData.cigarettesPerDay || 0) * pricePerCigarette).toFixed(2);
            const avoided = Math.floor(diffInDays * (userData.cigarettesPerDay || 0));
            
            // Assume 1 cigarette = 11 minutes of life lost
            const minutesRegained = avoided * 11;
            const hoursRegained = (minutesRegained / 60).toFixed(1);

            setStats({ 
                moneySaved: savedMoney, 
                cigarettesAvoided: avoided,
                lifeRegained: hoursRegained > 24 ? `${(hoursRegained/24).toFixed(1)}d` : `${hoursRegained}h`
            });

            // Calculate health progress based on first 30 days as a baseline for early recovery
            const progress = Math.min((diffInDays / 30) * 100, 100).toFixed(1);
            setHealthProgress(progress);
        };

        updateStats();
        const timer = setInterval(updateStats, 1000);
        return () => clearInterval(timer);
    }, [hasData, userData]);

    const handleSave = (e) => {
        e.preventDefault();
        localStorage.setItem('smokingData', JSON.stringify(userData));
        setHasData(true);
        Swal.fire({
            title: 'Journey Initialized',
            text: 'Your clinical recovery tracking is now active. Every second counts.',
            icon: 'success',
            confirmButtonColor: theme.colors.primary,
            background: theme.colors.surface,
            color: theme.colors.text
        });
    };

    const handleReset = () => {
        Swal.fire({
            title: 'Reset Clinical Data?',
            text: 'This will permanently delete your current journey progress. This cannot be reversed.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: theme.colors.error,
            cancelButtonColor: theme.colors.muted,
            confirmButtonText: 'Yes, reset journey',
            background: theme.colors.surface,
            color: theme.colors.text
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem('smokingData');
                setHasData(false);
                setUserData({ quitDate: '', pricePerPack: '', cigarettesPerPack: '20', cigarettesPerDay: '' });
            }
        });
    };

    const MetricCard = ({ icon: Icon, label, value, subtext, color }) => (
        <div style={{
            background: theme.colors.surface,
            borderRadius: theme.radii.xl,
            padding: '2rem',
            border: `1px solid ${theme.colors.border}40`,
            boxShadow: theme.shadows.sm,
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            cursor: 'default'
        }} className="metric-card">
            <div style={{ 
                width: '40px', 
                height: '40px', 
                background: (color || theme.colors.primary) + '15', 
                color: color || theme.colors.primary,
                borderRadius: theme.radii.lg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Icon size={20} />
            </div>
            <div>
                <div style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, lineHeight: 1.1 }}>{value}</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.4rem' }}>{label}</div>
            </div>
            {subtext && <div style={{ fontSize: '0.75rem', color: theme.colors.muted, borderTop: `1px solid ${theme.colors.border}30`, paddingTop: '0.75rem' }}>{subtext}</div>}
        </div>
    );

    const recoveryMilestones = [
        { time: '20 Min', desc: 'Heart rate & BP drop', icon: Heart, progress: 1 },
        { time: '12 Hours', desc: 'CO levels normalize', icon: Zap, progress: 15 },
        { time: '24 Hours', desc: 'Heart attack risk drops', icon: ShieldCheck, progress: 30 },
        { time: '48 Hours', desc: 'Nerve endings regrow', icon: Activity, progress: 45 },
        { time: '2 Weeks', desc: 'Lung function increases', icon: Wind, progress: 75 },
        { time: '1 Month', desc: 'Cilia regains function', icon: RefreshCw, progress: 100 }
    ];

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '100px 0 60px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
                
                {/* Navigation & Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }} className="counter-header">
                    <div>
                        <button 
                            onClick={() => navigate('/profile')}
                            style={{
                                background: 'transparent',
                                border: 'none',
                                color: theme.colors.primary,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontWeight: 'bold',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                marginBottom: '1rem',
                                padding: 0
                            }}
                        >
                            <ArrowLeft size={18} /> Dashboard
                        </button>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0, letterSpacing: '-0.02em' }}>
                            Cessation <span style={{ color: theme.colors.primary }}>Journey Tracker</span>
                        </h1>
                    </div>
                    {hasData && (
                        <button onClick={handleReset} style={{ background: 'transparent', border: `1px solid ${theme.colors.border}`, padding: '0.6rem 1rem', borderRadius: theme.radii.lg, color: theme.colors.muted, fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer' }}>
                            Reset Journey Data
                        </button>
                    )}
                </div>

                {!hasData ? (
                    <div className="row justify-content-center">
                        <div className="col-lg-6">
                            <div style={{ background: theme.colors.surface, borderRadius: theme.radii['3xl'], padding: '4rem', boxShadow: theme.shadows.premium, border: `1px solid ${theme.colors.border}50` }}>
                                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                                    <div style={{ width: '80px', height: '80px', background: theme.colors.primaryLight, color: theme.colors.primary, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                                        <Timer size={40} />
                                    </div>
                                    <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: theme.colors.text }}>Initialize Your Journey</h2>
                                    <p style={{ color: theme.colors.textSecondary }}>Enter your historical usage data to begin clinical tracking.</p>
                                </div>
                                
                                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    <div className="row g-3">
                                        <div className="col-12">
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'extrabold', color: theme.colors.textSecondary, textTransform: 'uppercase', marginBottom: '0.5rem' }}>The Moment You Quit</label>
                                            <input type="datetime-local" required style={{ width: '100%', padding: '1rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} onChange={e => setUserData({ ...userData, quitDate: e.target.value })} />
                                        </div>
                                        <div className="col-md-6">
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'extrabold', color: theme.colors.textSecondary, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Price Per Pack (EGP)</label>
                                            <input type="number" required placeholder="e.g. 60" style={{ width: '100%', padding: '1rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} onChange={e => setUserData({ ...userData, pricePerPack: e.target.value })} />
                                        </div>
                                        <div className="col-md-6">
                                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'extrabold', color: theme.colors.textSecondary, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Cigarettes Per Day</label>
                                            <input type="number" required placeholder="e.g. 20" style={{ width: '100%', padding: '1rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} onChange={e => setUserData({ ...userData, cigarettesPerDay: e.target.value })} />
                                        </div>
                                    </div>
                                    <button type="submit" style={{ marginTop: '1.5rem', background: theme.colors.primary, color: '#fff', border: 'none', padding: '1.25rem', borderRadius: theme.radii.lg, fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', boxShadow: theme.shadows.premium, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                                        Begin My Recovery <ArrowRight size={20} />
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="row g-4">
                        {/* Left Column: Progress & Visualization */}
                        <div className="col-lg-8">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                
                                {/* 1. Hero Journey Card */}
                                <div style={{ 
                                    background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`, 
                                    borderRadius: theme.radii['3xl'], 
                                    padding: '3rem', 
                                    color: '#fff',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    boxShadow: theme.shadows.premium
                                }}>
                                    <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.1 }}><Sparkles size={200} /></div>
                                    <div style={{ position: 'relative', zIndex: 2 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.15)', padding: '0.5rem 1rem', borderRadius: theme.radii.full, width: 'fit-content', marginBottom: '2rem', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                            <Activity size={16} /> RECOVERY LEVEL 1: ACUTE TRANSITION
                                        </div>
                                        <div style={{ fontSize: '3.5rem', fontWeight: 'extrabold', marginBottom: '0.5rem', letterSpacing: '-0.03em' }} className="counter-timer">
                                            {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m
                                        </div>
                                        <div style={{ fontSize: '1.25rem', fontWeight: 'medium', opacity: 0.9, marginBottom: '2.5rem' }}>Smoke-free and regenerating.</div>
                                        
                                        <div style={{ marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 'bold' }}>
                                            <span>Initial Recovery Phase</span>
                                            <span>{healthProgress}%</span>
                                        </div>
                                        <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.2)', borderRadius: '6px', overflow: 'hidden' }}>
                                            <div style={{ width: `${healthProgress}%`, height: '100%', background: '#fff', transition: '1s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                                        </div>
                                    </div>
                                </div>

                                {/* 2. Metrics Grid */}
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                    <MetricCard icon={Ban} label="Cigarettes Avoided" value={stats.cigarettesAvoided} subtext="Total units non-consumed" />
                                    <MetricCard icon={DollarSign} label="Financial Savings" value={`EGP ${stats.moneySaved}`} subtext="Capital redirected from tobacco" color={theme.colors.success} />
                                    <MetricCard icon={TrendingUp} label="Life Regained" value={stats.lifeRegained} subtext="Estimated biological time return" color={theme.colors.secondary} />
                                </div>

                                {/* 3. Health Recovery Timeline */}
                                <div style={{ background: theme.colors.surface, borderRadius: theme.radii['3xl'], padding: '2.5rem', border: `1px solid ${theme.colors.border}40`, boxShadow: theme.shadows.sm }}>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <ShieldCheck size={24} color={theme.colors.primary} /> Physiological Recovery Benchmarks
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                        {recoveryMilestones.map((ms, i) => {
                                            const isComplete = healthProgress >= ms.progress;
                                            return (
                                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.25rem', background: isComplete ? theme.colors.background : 'transparent', borderRadius: theme.radii.xl, border: isComplete ? `1px solid ${theme.colors.primary}20` : '1px solid transparent', transition: '0.3s' }}>
                                                    <div style={{ color: isComplete ? theme.colors.primary : theme.colors.muted }}>
                                                        {isComplete ? <CheckCircle2 size={24} /> : <div style={{ width: '24px', height: '24px', border: `2px solid ${theme.colors.border}`, borderRadius: '50%' }} />}
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <div style={{ fontSize: '1rem', fontWeight: 'bold', color: isComplete ? theme.colors.text : theme.colors.muted }}>{ms.time}</div>
                                                        <div style={{ fontSize: '0.85rem', color: theme.colors.textSecondary }}>{ms.desc}</div>
                                                    </div>
                                                    <div style={{ color: isComplete ? theme.colors.primary : theme.colors.muted }}>
                                                        <ms.icon size={20} />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Motivation & Tips */}
                        <div className="col-lg-4">
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                                
                                {/* Achievements Section */}
                                <div style={{ background: theme.colors.surface, borderRadius: theme.radii['3xl'], padding: '2.5rem', border: `1px solid ${theme.colors.border}40`, boxShadow: theme.shadows.sm }}>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <Award size={22} color="#F59E0B" /> Unlocked Milestones
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: theme.colors.background, borderRadius: theme.radii.lg }}>
                                            <div style={{ background: '#F59E0B20', color: '#F59E0B', padding: '0.5rem', borderRadius: '50%' }}><Trophy size={18} /></div>
                                            <div>
                                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>First 24 Hours</div>
                                                <div style={{ fontSize: '0.7rem', color: theme.colors.textSecondary }}>Initial metabolic stabilization</div>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: theme.colors.background, borderRadius: theme.radii.lg, opacity: healthProgress >= 50 ? 1 : 0.4 }}>
                                            <div style={{ background: theme.colors.primary + '20', color: theme.colors.primary, padding: '0.5rem', borderRadius: '50%' }}><Zap size={18} /></div>
                                            <div>
                                                <div style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Week One Veteran</div>
                                                <div style={{ fontSize: '0.7rem', color: theme.colors.textSecondary }}>Acute withdrawal management</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Cravings Intervention Tips */}
                                <div style={{ background: '#FEF2F2', borderRadius: theme.radii['3xl'], padding: '2.5rem', border: `1px solid ${theme.colors.error}20` }}>
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: theme.colors.error, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <BellRing size={22} /> Craving Rescue
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <div style={{ marginTop: '0.25rem' }}><CheckCircle2 size={16} color={theme.colors.error} /></div>
                                            <p style={{ fontSize: '0.85rem', color: theme.colors.textSecondary, margin: 0 }}><strong>The 5-Minute Rule:</strong> Cravings usually fade in 300 seconds. Distract your mind.</p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <div style={{ marginTop: '0.25rem' }}><CheckCircle2 size={16} color={theme.colors.error} /></div>
                                            <p style={{ fontSize: '0.85rem', color: theme.colors.textSecondary, margin: 0 }}><strong>Deep Breath Sequence:</strong> 3 deep breaths stimulate the vagus nerve and reduce anxiety.</p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <div style={{ marginTop: '0.25rem' }}><CheckCircle2 size={16} color={theme.colors.error} /></div>
                                            <p style={{ fontSize: '0.85rem', color: theme.colors.textSecondary, margin: 0 }}><strong>Hydration:</strong> Sip ice-cold water to manage oral fixation and flush toxins.</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Final Motivation */}
                                <div style={{ background: theme.colors.primaryLight + '30', borderRadius: theme.radii['3xl'], padding: '2.5rem', textAlign: 'center' }}>
                                    <div style={{ color: theme.colors.primary, marginBottom: '1rem' }}><Sparkles size={32} style={{ margin: '0 auto' }} /></div>
                                    <h4 style={{ fontWeight: 'bold', marginBottom: '0.75rem' }}>Stay Resilient</h4>
                                    <p style={{ fontSize: '0.85rem', color: theme.colors.textSecondary, marginBottom: '1.5rem' }}>Every minute you resist, your body heals a little more. You are reclaiming your pulmonary autonomy.</p>
                                    <button onClick={() => navigate('/quit-programs')} style={{ background: 'transparent', border: `1.5px solid ${theme.colors.primary}`, color: theme.colors.primary, padding: '0.75rem 1.5rem', borderRadius: theme.radii.lg, fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer' }}>
                                        Browse Programs
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .metric-card:hover {
                    transform: translateY(-5px);
                    box-shadow: ${theme.shadows.md};
                    border-color: ${theme.colors.primary}40 !important;
                }
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                    outline: none;
                }
                @media (max-width: 992px) {
                    .counter-header { flex-direction: column; }
                    .counter-timer { fontSize: 2.5rem !important; }
                }
                @media (max-width: 768px) {
                    .counter-timer { fontSize: 2rem !important; }
                    .metric-card { padding: 1.5rem !important; }
                }
            `}</style>
        </div>
    );
};

export default SmokingCounter;