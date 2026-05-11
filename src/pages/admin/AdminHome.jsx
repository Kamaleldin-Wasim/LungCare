import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, FileText, UserCheck, Stethoscope, Edit, Trash2, Check, Plus, Calendar, MapPin, User, ArrowUpRight, Clock, ShieldCheck } from 'lucide-react';
import Swal from 'sweetalert2';
import theme from '../../theme';
import StatCard from '../../components/dashboard/StatCard';

const AdminHome = () => {
    const navigate = useNavigate();

    const stats = [
        { label: "Community Stories", value: "1,230", icon: <FileText size={24} color={theme.colors.primary} />, path: "/admin/stories" },
        { label: "Registered Patients", value: "12,450", icon: <Users size={24} color={theme.colors.secondary} />, path: "#" },
        { label: "Verified Doctors", value: "382", icon: <UserCheck size={24} color={theme.colors.accent} />, path: "/admin/doctors" },
        { label: "Medical Centers", value: "214", icon: <Stethoscope size={24} color={theme.colors.primary} />, path: "/admin/hospitals" }
    ];

    const [seminars, setSeminars] = useState(() => {
        const saved = localStorage.getItem('global_seminars');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: "Respiratory Health Summit", time: "Oct 25 – 7:00 PM", location: "Global Medical Hub", speaker: "Dr. Elena Vance" }
        ];
    });

    const [newSeminar, setNewSeminar] = useState({ name: '', time: '', location: '', speaker: '' });
    const [editingId, setEditingId] = useState(null);

    const handleSaveSeminar = () => {
        if (!newSeminar.name || !newSeminar.time) {
            Swal.fire('Validation Error', 'Seminar Name and Scheduled Time are required.', 'error');
            return;
        }

        let updatedSeminars;
        if (editingId) {
            updatedSeminars = seminars.map(s => s.id === editingId ? { ...newSeminar, id: editingId } : s);
            setEditingId(null);
            Swal.fire({ title: 'Success', text: 'Seminar updated successfully.', icon: 'success', confirmButtonColor: theme.colors.primary });
        } else {
            updatedSeminars = [...seminars, { ...newSeminar, id: Date.now() }];
            Swal.fire({ title: 'Success', text: 'New seminar scheduled.', icon: 'success', confirmButtonColor: theme.colors.primary });
        }

        setSeminars(updatedSeminars);
        localStorage.setItem('global_seminars', JSON.stringify(updatedSeminars));
        setNewSeminar({ name: '', time: '', location: '', speaker: '' });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Delete Seminar?',
            text: "This action cannot be undone. All registrations will be canceled.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: theme.colors.error,
            cancelButtonColor: theme.colors.muted,
            confirmButtonText: 'Yes, delete'
        }).then((result) => {
            if (result.isConfirmed) {
                const filtered = seminars.filter(item => item.id !== id);
                setSeminars(filtered);
                localStorage.setItem('global_seminars', JSON.stringify(filtered));
                Swal.fire('Deleted!', 'Seminar has been removed.', 'success');
            }
        });
    };

    const startEdit = (seminar) => {
        setEditingId(seminar.id);
        setNewSeminar({ name: seminar.name, time: seminar.time, location: seminar.location, speaker: seminar.speaker });
    };

    const cardStyle = {
        background: theme.colors.surface,
        borderRadius: theme.radii.xl,
        padding: '2rem',
        boxShadow: theme.shadows.premium,
        border: `1px solid ${theme.colors.border}50`
    };

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 0 80px' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
                
                {/* Dashboard Header */}
                <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }} className="admin-header">
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0 }}>Infrastructure Overview</h1>
                        <p style={{ color: theme.colors.textSecondary, marginTop: '0.5rem', fontSize: '1.1rem' }}>Global monitoring and management of LungCare health assets.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div style={{ 
                            padding: '0.75rem 1.25rem', 
                            background: theme.colors.primaryLight, 
                            color: theme.colors.primary,
                            borderRadius: theme.radii.lg,
                            fontWeight: theme.typography.weights.bold,
                            fontSize: theme.typography.sizes.sm,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}>
                            <ShieldCheck size={18} /> System Status: Optimal
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="row g-4 mb-5">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="col-md-6 col-lg-3">
                            <div 
                                onClick={() => stat.path !== '#' && navigate(stat.path)}
                                style={{
                                ...cardStyle,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem',
                                transition: theme.transitions.default,
                                cursor: 'pointer'
                            }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ 
                                        width: '48px', 
                                        height: '48px', 
                                        background: theme.colors.background, 
                                        borderRadius: theme.radii.lg,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: theme.colors.primary
                                    }}>{stat.icon}</div>
                                    <ArrowUpRight size={20} color={theme.colors.muted} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '2rem', fontWeight: theme.typography.weights.extrabold, margin: 0 }}>{stat.value}</h4>
                                    <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.sm, margin: 0, fontWeight: theme.typography.weights.medium }}>{stat.label}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row g-5">
                    {/* Seminar Management */}
                    <div className="col-lg-8">
                        <div style={{ ...cardStyle, padding: '2.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.bold, margin: 0 }}>Global Events & Seminars</h3>
                                <button 
                                    onClick={() => { setEditingId(null); setNewSeminar({ name: '', time: '', location: '', speaker: '' }); }}
                                    style={{ background: theme.colors.primaryLight, color: theme.colors.primary, border: 'none', padding: '0.5rem 1rem', borderRadius: theme.radii.md, fontWeight: 'bold', fontSize: '0.8rem', cursor: 'pointer' }}
                                >
                                    <Plus size={14} /> Schedule New
                                </button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                {seminars.map((s) => (
                                    <div key={s.id} style={{
                                        padding: '1.5rem',
                                        background: theme.colors.background,
                                        borderRadius: theme.radii.xl,
                                        border: editingId === s.id ? `1px solid ${theme.colors.primary}` : `1px solid ${theme.colors.border}50`,
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        flexWrap: 'wrap',
                                        gap: '1.5rem'
                                    }}>
                                        <div>
                                            <h5 style={{ fontSize: '1.1rem', fontWeight: theme.typography.weights.bold, marginBottom: '0.5rem' }}>{s.name}</h5>
                                            <div style={{ display: 'flex', gap: '1.5rem', color: theme.colors.textSecondary, fontSize: '0.85rem' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={14} /> {s.time}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={14} /> {s.location}</span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={14} /> {s.speaker}</span>
                                            </div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                                            <button onClick={() => startEdit(s)} style={{ background: '#fff', border: `1px solid ${theme.colors.border}`, padding: '0.5rem', borderRadius: theme.radii.md, cursor: 'pointer', color: theme.colors.primary }}>
                                                <Edit size={16} />
                                            </button>
                                            <button onClick={() => handleDelete(s.id)} style={{ background: '#fff', border: `1px solid ${theme.colors.border}`, padding: '0.5rem', borderRadius: theme.radii.md, cursor: 'pointer', color: theme.colors.error }}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Form */}
                    <div className="col-lg-4">
                        <div style={cardStyle}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: theme.typography.weights.bold, marginBottom: '2rem' }}>
                                {editingId ? "Update Seminar" : "Schedule Seminar"}
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>Seminar Title</label>
                                    <input type="text" placeholder="e.g. Clinical Lung Research" style={{ width: '100%', padding: '0.75rem', borderRadius: theme.radii.lg, border: `1px solid ${theme.colors.border}`, background: theme.colors.background }} value={newSeminar.name} onChange={e => setNewSeminar({ ...newSeminar, name: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>Scheduled Time</label>
                                    <input type="text" placeholder="e.g. Nov 12 – 6:00 PM" style={{ width: '100%', padding: '0.75rem', borderRadius: theme.radii.lg, border: `1px solid ${theme.colors.border}`, background: theme.colors.background }} value={newSeminar.time} onChange={e => setNewSeminar({ ...newSeminar, time: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>Medical Facility</label>
                                    <input type="text" placeholder="e.g. St. Mary Hospital" style={{ width: '100%', padding: '0.75rem', borderRadius: theme.radii.lg, border: `1px solid ${theme.colors.border}`, background: theme.colors.background }} value={newSeminar.location} onChange={e => setNewSeminar({ ...newSeminar, location: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>Lead Speaker</label>
                                    <input type="text" placeholder="e.g. Dr. Jane Doe" style={{ width: '100%', padding: '0.75rem', borderRadius: theme.radii.lg, border: `1px solid ${theme.colors.border}`, background: theme.colors.background }} value={newSeminar.speaker} onChange={e => setNewSeminar({ ...newSeminar, speaker: e.target.value })} />
                                </div>
                                
                                <button 
                                    onClick={handleSaveSeminar}
                                    style={{
                                        marginTop: '1rem',
                                        padding: '1rem',
                                        background: theme.colors.primary,
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: theme.radii.lg,
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        boxShadow: theme.shadows.premium
                                    }}
                                >
                                    {editingId ? "Save Changes" : "Create Seminar"}
                                </button>
                                {editingId && (
                                    <button 
                                        onClick={() => { setEditingId(null); setNewSeminar({ name: '', time: '', location: '', speaker: '' }); }}
                                        style={{ background: 'none', border: 'none', color: theme.colors.muted, fontSize: '0.8rem', cursor: 'pointer' }}
                                    >Cancel Edit</button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    outline: none;
                    box-shadow: 0 0 0 3px ${theme.colors.primary}15;
                }
                @media (max-width: 992px) {
                    .admin-header { flex-direction: column; alignItems: flex-start !important; }
                    .admin-header h1 { fontSize: 2rem !important; }
                }
                @media (max-width: 768px) {
                    .admin-header h1 { fontSize: 1.75rem !important; }
                }
            `}</style>
        </div>
    );
};

export default AdminHome;