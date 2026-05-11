import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
    User, Mail, Activity, History, LogOut, Save, ShieldCheck, 
    Heart, UserCircle, Settings, Bell, Zap, Calendar, 
    ArrowRight, MessageSquare, BookOpen, Stethoscope, Eye
} from 'lucide-react';
import Swal from 'sweetalert2';
import theme from '../../theme';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    
    const [userData, setUserData] = useState({
        fullName: '',
        email: '',
        age: '',
        gender: 'Male',
        cigarettesPerDay: '',
        yearsOfSmoking: '',
        medicalHistory: '',
        familyDiseases: '',
        previousQuitAttempts: ''
    });

    useEffect(() => {
        const users = JSON.parse(localStorage.getItem('users_list') || '[]');
        const loggedInUser = users.find(u => u.email === user?.email);

        if (loggedInUser) {
            setUserData(prevData => ({ ...prevData, ...loggedInUser }));
        } else if (user?.role === 'admin') {
            setUserData(prevData => ({
                ...prevData,
                fullName: 'Administrator',
                email: 'admin@lungcare.com'
            }));
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData({ ...userData, [name]: value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('users_list') || '[]');
        const updatedUsers = users.map(u => u.email === user?.email ? { ...u, ...userData } : u);
        localStorage.setItem('users_list', JSON.stringify(updatedUsers));
        
        Swal.fire({
            title: 'Profile Saved',
            text: 'Your medical profile has been updated successfully.',
            icon: 'success',
            confirmButtonColor: theme.colors.primary,
            customClass: { popup: 'swal-custom-popup' }
        });
    };

    const handleLogoutAction = () => {
        Swal.fire({
            title: 'Sign Out?',
            text: 'Are you sure you want to end your secure session?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: theme.colors.error,
            cancelButtonColor: theme.colors.muted,
            confirmButtonText: 'Sign Out'
        }).then((result) => {
            if (result.isConfirmed) {
                logout();
                navigate('/');
            }
        });
    };

    const dashboardTools = [
        { 
            title: "Cessation Monitor", 
            desc: "Track smoking-free days and financial savings.", 
            icon: <Activity size={24} />, 
            path: "/smoking-counter", 
            color: theme.colors.primary 
        },
        { 
            title: "Oncology Risk", 
            desc: "Clinically-validated lung cancer risk assessment.", 
            icon: <ShieldCheck size={24} />, 
            path: "/cancer-risk", 
            color: theme.colors.secondary 
        },
        { 
            title: "Anatomy Scanner", 
            desc: "Interactive 3D model of respiratory system.", 
            icon: <Eye size={24} />, 
            path: "/bmodel", 
            color: theme.colors.accent 
        },
        { 
            title: "Nicotine Test", 
            desc: "Analyze dependency levels and recovery paths.", 
            icon: <Zap size={24} />, 
            path: "/nicotine-test", 
            color: "#F59E0B" 
        },
        { 
            title: "Specialist Network", 
            desc: "Connect with verified doctors and clinics.", 
            icon: <Stethoscope size={24} />, 
            path: "/doctors-and-centers", 
            color: theme.colors.primary 
        },
        { 
            title: "Support Community", 
            desc: "Share your journey with others and gain strength.", 
            icon: <MessageSquare size={24} />, 
            path: "/community", 
            color: theme.colors.secondary 
        }
    ];

    const cardStyle = {
        background: theme.colors.surface,
        borderRadius: theme.radii['2xl'],
        padding: '2rem',
        boxShadow: theme.shadows.premium,
        border: `1px solid ${theme.colors.border}50`,
        transition: theme.transitions.default
    };

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 0 80px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                
                {/* Header Welcome */}
                <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }} className="profile-header">
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>
                            Welcome back, {userData.fullName.split(' ')[0]}
                        </h1>
                        <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem', margin: 0 }}>
                            Manage your respiratory health journey and clinical profile.
                        </p>
                    </div>
                    <div style={{ display: 'flex', background: theme.colors.surface, padding: '0.4rem', borderRadius: theme.radii.xl, border: `1px solid ${theme.colors.border}`, gap: '0.4rem' }}>
                        <button 
                            onClick={() => setActiveTab('overview')}
                            style={{
                                padding: '0.6rem 1.2rem',
                                borderRadius: theme.radii.lg,
                                border: 'none',
                                background: activeTab === 'overview' ? theme.colors.primary : 'transparent',
                                color: activeTab === 'overview' ? '#fff' : theme.colors.textSecondary,
                                fontWeight: 'bold',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                        >Overview</button>
                        <button 
                            onClick={() => setActiveTab('profile')}
                            style={{
                                padding: '0.6rem 1.2rem',
                                borderRadius: theme.radii.lg,
                                border: 'none',
                                background: activeTab === 'profile' ? theme.colors.primary : 'transparent',
                                color: activeTab === 'profile' ? '#fff' : theme.colors.textSecondary,
                                fontWeight: 'bold',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                transition: '0.2s'
                            }}
                        >Medical Profile</button>
                    </div>
                </div>

                {activeTab === 'overview' ? (
                    <div className="row g-4">
                        {/* Summary Stats */}
                        <div className="col-12">
                            <div style={{ 
                                ...cardStyle, 
                                background: theme.colors.gradient, 
                                color: '#fff', 
                                display: 'flex', 
                                justifyContent: 'space-around', 
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '2rem'
                            }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Account Status</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <ShieldCheck size={24} /> Verified Patient
                                    </div>
                                </div>
                                <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.2)' }} />
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Last Assessment</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>2 Days Ago</div>
                                </div>
                                <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.2)' }} />
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Health Score</div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#4ADE80' }}>84/100</div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Tools Grid */}
                        {dashboardTools.map((tool, idx) => (
                            <div key={idx} className="col-md-6 col-lg-4">
                                <div 
                                    onClick={() => navigate(tool.path)}
                                    style={{ ...cardStyle, cursor: 'pointer', height: '100%' }}
                                    className="dashboard-card"
                                >
                                    <div style={{ 
                                        width: '56px', 
                                        height: '56px', 
                                        background: tool.color + '15', 
                                        color: tool.color, 
                                        borderRadius: theme.radii.lg,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '1.5rem',
                                        transition: '0.3s'
                                    }} className="tool-icon">
                                        {tool.icon}
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.75rem', color: theme.colors.text }}>{tool.title}</h3>
                                    <p style={{ color: theme.colors.textSecondary, fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{tool.desc}</p>
                                    <div style={{ marginTop: '1.5rem', color: theme.colors.primary, fontWeight: 'bold', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        Open Tool <ArrowRight size={16} />
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Recent Activity / Educational CTA */}
                        <div className="col-lg-8">
                            <div style={cardStyle}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <BookOpen size={20} color={theme.colors.primary} /> Personalized Education
                                </h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {[
                                        { title: "Pulmonary Oncology & Diagnostics", time: "5 min read", cat: "Clinical", path: "/education/lung-cancer" },
                                        { title: "Tobacco Pathology & Addiction", time: "8 min read", cat: "Recovery", path: "/education/smoking-awareness" },
                                        { title: "Medical Myths vs Evidence", time: "4 min read", cat: "Wellness", path: "/education/myths-facts" }
                                    ].map((item, i) => (
                                        <div 
                                            key={i} 
                                            onClick={() => navigate(item.path)}
                                            style={{ 
                                            display: 'flex', 
                                            alignItems: 'center', 
                                            justifyContent: 'space-between',
                                            padding: '1rem 1.5rem',
                                            background: theme.colors.background,
                                            borderRadius: theme.radii.lg,
                                            border: `1px solid ${theme.colors.border}40`,
                                            cursor: 'pointer',
                                            transition: '0.2s'
                                        }} className="edu-item-card">
                                            <div>
                                                <div style={{ fontSize: '0.7rem', fontWeight: 'bold', color: theme.colors.primary, textTransform: 'uppercase', marginBottom: '0.2rem' }}>{item.cat}</div>
                                                <div style={{ fontWeight: 'bold', color: theme.colors.text }}>{item.title}</div>
                                            </div>
                                            <span style={{ fontSize: '0.8rem', color: theme.colors.muted }}>{item.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div style={{ ...cardStyle, background: theme.colors.primaryLight, border: `1px solid ${theme.colors.primary}20` }}>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem', color: theme.colors.primary }}>Proactive Alert</h3>
                                <p style={{ fontSize: '0.95rem', color: theme.colors.textSecondary, lineHeight: 1.6, marginBottom: '1.5rem' }}>
                                    Based on your smoking history, we recommend scheduling a preventative screening every 6 months.
                                </p>
                                <button 
                                    onClick={() => navigate('/doctors-and-centers')}
                                    style={{
                                        width: '100%',
                                        padding: '0.8rem',
                                        background: theme.colors.primary,
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: theme.radii.lg,
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >Find Local Clinic</button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div style={cardStyle}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
                                    <ShieldCheck color={theme.colors.primary} size={28} />
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.bold, margin: 0 }}>Medical History & Vitals</h3>
                                </div>

                                <form onSubmit={handleSave}>
                                    <div className="row">
                                        <div className="col-md-6" style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>FULL NAME</label>
                                            <input name="fullName" style={{ width: '100%', padding: '0.8rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={userData.fullName} onChange={handleChange} required />
                                        </div>
                                        <div className="col-md-6" style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>CONTACT EMAIL</label>
                                            <input name="email" style={{ width: '100%', padding: '0.8rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.border + '30', cursor: 'not-allowed' }} value={userData.email} readOnly />
                                        </div>
                                        <div className="col-md-4" style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>AGE</label>
                                            <input name="age" type="number" style={{ width: '100%', padding: '0.8rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={userData.age} onChange={handleChange} required />
                                        </div>
                                        <div className="col-md-4" style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>DAILY USAGE</label>
                                            <input name="cigarettesPerDay" type="number" style={{ width: '100%', padding: '0.8rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={userData.cigarettesPerDay} onChange={handleChange} />
                                        </div>
                                        <div className="col-md-4" style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>YEARS SMOKING</label>
                                            <input name="yearsOfSmoking" type="number" style={{ width: '100%', padding: '0.8rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={userData.yearsOfSmoking} onChange={handleChange} />
                                        </div>
                                        <div className="col-12" style={{ marginBottom: '1.5rem' }}>
                                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>MEDICAL HISTORY & CHRONIC CONDITIONS</label>
                                            <textarea 
                                                name="medicalHistory" 
                                                rows="4" 
                                                style={{ width: '100%', padding: '0.8rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background, resize: 'none' }} 
                                                value={userData.medicalHistory} 
                                                onChange={handleChange} 
                                            />
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem', gap: '1rem' }}>
                                        <button type="submit" style={{
                                            background: theme.colors.primary,
                                            color: '#fff',
                                            border: 'none',
                                            padding: '0.8rem 2rem',
                                            borderRadius: theme.radii.lg,
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            boxShadow: theme.shadows.premium
                                        }}><Save size={18} /> Save Changes</button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div style={cardStyle}>
                                <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Account Controls</h4>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <button onClick={handleLogoutAction} style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: '#FEF2F2',
                                        border: `1px solid ${theme.colors.error}20`,
                                        borderRadius: theme.radii.lg,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        fontWeight: 'bold',
                                        color: theme.colors.error,
                                        cursor: 'pointer'
                                    }}><LogOut size={18} /> Sign Out Safely</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .dashboard-card:hover {
                    transform: translateY(-8px);
                    border-color: ${theme.colors.primary}40 !important;
                }
                .dashboard-card:hover .tool-icon {
                    transform: scale(1.1);
                    background: ${theme.colors.primary} !important;
                    color: #fff !important;
                }
                .swal-custom-popup {
                    border-radius: ${theme.radii['2xl']} !important;
                    font-family: ${theme.typography.fontFamily} !important;
                }
                @media (max-width: 992px) {
                    .profile-header { flex-direction: column; alignItems: flex-start !important; }
                    .profile-header h1 { fontSize: 2rem !important; }
                }
                @media (max-width: 768px) {
                    .profile-header h1 { fontSize: 1.75rem !important; }
                    .dashboard-card { padding: 1.5rem !important; }
                }
            `}</style>
        </div>
    );
};

export default Profile;