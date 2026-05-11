import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Edit, Trash2, UserPlus, Mail, Phone, Award, Search, X, ShieldCheck, ArrowLeft } from 'lucide-react';
import Swal from 'sweetalert2';
import theme from '../../theme';

const DoctorsManagement = () => {
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState(() => {
        return JSON.parse(localStorage.getItem('all_doctors')) || [];
    });
    const [showModal, setShowModal] = useState(false);
    const [currentDoctor, setCurrentDoctor] = useState({ id: '', name: '', email: '', phone: '', specialty: '', rating: '5.0' });
    const [isEditing, setIsEditing] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSave = (e) => {
        e.preventDefault();
        let updated;
        if (isEditing) {
            updated = doctors.map(doc => doc.id === currentDoctor.id ? currentDoctor : doc);
        } else {
            updated = [...doctors, { ...currentDoctor, id: Date.now() }];
        }
        setDoctors(updated);
        localStorage.setItem('all_doctors', JSON.stringify(updated));
        setShowModal(false);
        Swal.fire({
            title: 'Profile Updated',
            text: 'Doctor information has been saved successfully.',
            icon: 'success',
            confirmButtonColor: theme.colors.primary,
            customClass: { popup: 'swal-custom-popup' }
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Remove Doctor?',
            text: "This profile will be permanently deleted from the infrastructure.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: theme.colors.error,
            cancelButtonColor: theme.colors.muted,
            confirmButtonText: 'Yes, remove'
        }).then((result) => {
            if (result.isConfirmed) {
                const updated = doctors.filter(doc => doc.id !== id);
                setDoctors(updated);
                localStorage.setItem('all_doctors', JSON.stringify(updated));
                Swal.fire('Removed!', 'Doctor profile has been deleted.', 'success');
            }
        });
    };

    const filteredDoctors = doctors.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        doc.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'flex-end', 
                    marginBottom: '3rem',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0 }}>Doctors Directory</h1>
                        <p style={{ color: theme.colors.textSecondary, marginTop: '0.5rem', fontSize: '1.1rem' }}>Manage and verify medical professional profiles on the platform.</p>
                    </div>
                    <button 
                        onClick={() => { setIsEditing(false); setCurrentDoctor({ name: '', email: '', phone: '', specialty: '', rating: '5.0' }); setShowModal(true); }}
                        style={{ 
                            background: theme.colors.primary,
                            color: '#fff',
                            border: 'none',
                            padding: '1rem 2rem',
                            borderRadius: theme.radii.lg,
                            fontWeight: theme.typography.weights.bold,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            boxShadow: theme.shadows.premium,
                            transition: theme.transitions.default,
                            cursor: 'pointer'
                        }}
                    >
                        <UserPlus size={20} /> Add Professional
                    </button>
                </div>

                {/* Filters & Search */}
                <div style={{ 
                    background: theme.colors.surface, 
                    padding: '1rem 1.5rem', 
                    borderRadius: theme.radii.xl, 
                    marginBottom: '2rem',
                    boxShadow: theme.shadows. premium,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    border: `1px solid ${theme.colors.border}50`
                }}>
                    <Search size={22} color={theme.colors.muted} />
                    <input 
                        type="text" 
                        placeholder="Search by name, specialty or clinical ID..." 
                        style={{ border: 'none', outline: 'none', flex: 1, fontSize: theme.typography.sizes.base, background: 'transparent', color: theme.colors.text }}
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Data Table */}
                <div style={{ 
                    background: theme.colors.surface, 
                    borderRadius: theme.radii['2xl'], 
                    boxShadow: theme.shadows.premium,
                    overflow: 'hidden',
                    border: `1px solid ${theme.colors.border}50`
                }}>
                    <div className="table-responsive">
                        <table className="table" style={{ margin: 0 }}>
                            <thead>
                                <tr style={{ background: theme.colors.background, borderBottom: `1px solid ${theme.colors.border}` }}>
                                    <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Practitioner</th>
                                    <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Specialty</th>
                                    <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Contact Details</th>
                                    <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' }}>Management</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDoctors.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: 'center', padding: '100px', color: theme.colors.muted }}>
                                            No practitioners found in the infrastructure.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredDoctors.map(doc => (
                                        <tr key={doc.id} style={{ verticalAlign: 'middle', borderBottom: `1px solid ${theme.colors.border}30` }}>
                                            <td style={{ padding: '1.5rem 2rem' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                    <div style={{ 
                                                        width: '50px', 
                                                        height: '50px', 
                                                        background: theme.colors.primaryLight, 
                                                        color: theme.colors.primary, 
                                                        borderRadius: theme.radii.lg, 
                                                        display: 'flex', 
                                                        alignItems: 'center', 
                                                        justifyContent: 'center', 
                                                        fontWeight: 'bold', 
                                                        fontSize: '1.25rem' 
                                                    }}>
                                                        {doc.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: theme.typography.weights.bold, color: theme.colors.text, fontSize: '1.1rem' }}>{doc.name}</div>
                                                        <div style={{ fontSize: '0.75rem', color: theme.colors.muted, fontWeight: 'bold' }}>ID: {doc.id.toString().slice(-8)}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem 2rem' }}>
                                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: theme.colors.secondaryLight, color: theme.colors.secondary, padding: '0.5rem 1rem', borderRadius: theme.radii.full, fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                    <Award size={14} /> {doc.specialty}
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem 2rem' }}>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: theme.colors.textSecondary }}><Mail size={14} /> {doc.email}</div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: theme.colors.textSecondary }}><Phone size={14} /> {doc.phone}</div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem 2rem', textAlign: 'center' }}>
                                                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                                    <button 
                                                        onClick={() => { setCurrentDoctor(doc); setIsEditing(true); setShowModal(true); }}
                                                        style={{ background: 'none', border: 'none', color: theme.colors.primary, cursor: 'pointer', padding: '0.5rem', transition: '0.2s' }}
                                                        className="action-btn"
                                                    >
                                                        <Edit size={20} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDelete(doc.id)}
                                                        style={{ background: 'none', border: 'none', color: theme.colors.error, cursor: 'pointer', padding: '0.5rem', transition: '0.2s' }}
                                                        className="action-btn"
                                                    >
                                                        <Trash2 size={20} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ 
                    position: 'fixed', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    bottom: 0, 
                    background: 'rgba(15, 24, 42, 0.8)', 
                    backdropFilter: 'blur(8px)',
                    zIndex: 2000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.5rem'
                }}>
                    <div style={{ 
                        background: theme.colors.surface, 
                        width: '100%', 
                        maxWidth: '540px', 
                        borderRadius: theme.radii['2xl'], 
                        boxShadow: theme.shadows.xl,
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ padding: '2rem 2.5rem', borderBottom: `1px solid ${theme.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: theme.colors.background }}>
                            <h3 style={{ margin: 0, fontWeight: theme.typography.weights.extrabold, fontSize: '1.5rem' }}>{isEditing ? 'Edit Practitioner' : 'New Professional Profile'}</h3>
                            <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.colors.muted }}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSave} style={{ padding: '2.5rem' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>PRACTITIONER NAME</label>
                                <input style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={currentDoctor.name} onChange={e => setCurrentDoctor({ ...currentDoctor, name: e.target.value })} required placeholder="Dr. Jane Doe" />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>OFFICIAL EMAIL</label>
                                <input type="email" style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={currentDoctor.email} onChange={e => setCurrentDoctor({ ...currentDoctor, email: e.target.value })} required placeholder="jane@clinic.com" />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>SPECIALTY</label>
                                    <input style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={currentDoctor.specialty} onChange={e => setCurrentDoctor({ ...currentDoctor, specialty: e.target.value })} required placeholder="Pulmonology" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.6rem' }}>PHONE</label>
                                    <input style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={currentDoctor.phone} onChange={e => setCurrentDoctor({ ...currentDoctor, phone: e.target.value })} required placeholder="+1 234 567 890" />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button type="submit" style={{ flex: 2, background: theme.colors.primary, color: '#fff', border: 'none', padding: '1rem', borderRadius: theme.radii.lg, fontWeight: 'bold', cursor: 'pointer', boxShadow: theme.shadows.premium }}>
                                    {isEditing ? 'Save Changes' : 'Initialize Profile'}
                                </button>
                                <button type="button" onClick={() => setShowModal(false)} style={{ flex: 1, background: theme.colors.background, color: theme.colors.textSecondary, border: `1px solid ${theme.colors.border}`, padding: '1rem', borderRadius: theme.radii.lg, fontWeight: 'bold', cursor: 'pointer' }}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style>{`
                .action-btn:hover {
                    background: ${theme.colors.primaryLight} !important;
                    border-radius: ${theme.radii.md};
                }
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    outline: none;
                    background: #fff !important;
                }
                .swal-custom-popup {
                    border-radius: ${theme.radii['2xl']} !important;
                    font-family: ${theme.typography.fontFamily} !important;
                }
            `}</style>
        </div>
    );
};

export default DoctorsManagement;