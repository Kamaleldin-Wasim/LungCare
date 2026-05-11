import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit, Building2, MapPin, Globe, Plus, Search, Filter, X, ShieldCheck, ArrowLeft } from 'lucide-react';
import Swal from 'sweetalert2';
import theme from '../../theme';

const HospitalsManagement = () => {
    const navigate = useNavigate();
    const [facilities, setFacilities] = useState(() => {
        return JSON.parse(localStorage.getItem('all_hospitals')) || [];
    });
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ id: null, name: '', type: '', location: '', googleMaps: '' });
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        let updated;
        if (isEditing) {
            updated = facilities.map(f => f.id === formData.id ? formData : f);
        } else {
            updated = [...facilities, { ...formData, id: Date.now() }];
        }
        setFacilities(updated);
        localStorage.setItem('all_hospitals', JSON.stringify(updated));
        Swal.fire({
            title: 'Infrastructure Updated',
            text: isEditing ? 'Facility details have been refined.' : 'New medical center registered.',
            icon: 'success',
            confirmButtonColor: theme.colors.primary,
            customClass: { popup: 'swal-custom-popup' }
        });
        resetForm();
    };

    const resetForm = () => {
        setFormData({ id: null, name: '', type: '', location: '', googleMaps: '' });
        setIsEditing(false);
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'Decommission Facility?',
            text: "This center will be removed from the active directory.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: theme.colors.error,
            cancelButtonColor: theme.colors.muted,
            confirmButtonText: 'Yes, remove'
        }).then((result) => {
            if (result.isConfirmed) {
                const updated = facilities.filter(f => f.id !== id);
                setFacilities(updated);
                localStorage.setItem('all_hospitals', JSON.stringify(updated));
                Swal.fire('Removed!', 'Facility has been decommissioned.', 'success');
            }
        });
    };

    const filteredFacilities = facilities.filter(f => 
        f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        f.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.type.toLowerCase().includes(searchTerm.toLowerCase())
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
                <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, margin: 0 }}>Clinical Facilities</h1>
                        <p style={{ color: theme.colors.textSecondary, marginTop: '0.5rem', fontSize: '1.1rem' }}>Maintain the directory of specialized lung care centers and labs.</p>
                    </div>
                </div>

                <div className="row g-5">
                    {/* Form Section */}
                    <div className="col-lg-4">
                        <div style={{ 
                            background: theme.colors.surface, 
                            borderRadius: theme.radii['2xl'], 
                            padding: '2.5rem',
                            boxShadow: theme.shadows.premium,
                            position: 'sticky',
                            top: '120px',
                            border: `1px solid ${theme.colors.border}50`
                        }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: theme.typography.weights.bold, marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                {isEditing ? <Edit size={20} color={theme.colors.primary} /> : <Plus size={20} color={theme.colors.primary} />}
                                {isEditing ? 'Refine Details' : 'Register Facility'}
                            </h3>
                            <form onSubmit={handleSubmit}>
                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>FACILITY NAME</label>
                                    <input name="name" style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} placeholder="e.g. Global Medical Center" value={formData.name} onChange={handleChange} required />
                                </div>
                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>FACILITY TYPE</label>
                                    <select name="type" style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} value={formData.type} onChange={handleChange} required>
                                        <option value="">Select Type</option>
                                        <option value="Lab">Diagnostic Lab</option>
                                        <option value="Hospital">Specialized Hospital</option>
                                        <option value="Clinic">Respiratory Clinic</option>
                                    </select>
                                </div>
                                <div style={{ marginBottom: '1.25rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>LOCATION / AREA</label>
                                    <input name="location" style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} placeholder="City, State" value={formData.location} onChange={handleChange} required />
                                </div>
                                <div style={{ marginBottom: '2rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>MAPS INTEGRATION (URL)</label>
                                    <input type="url" name="googleMaps" style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} placeholder="https://maps.google.com/..." value={formData.googleMaps} onChange={handleChange} required />
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button type="submit" style={{ flex: 2, background: theme.colors.primary, color: '#fff', border: 'none', padding: '1rem', borderRadius: theme.radii.lg, fontWeight: 'bold', cursor: 'pointer', boxShadow: theme.shadows.premium }}>
                                        {isEditing ? 'Save Changes' : 'Initialize Center'}
                                    </button>
                                    {isEditing && (
                                        <button type="button" onClick={resetForm} style={{ flex: 1, background: theme.colors.background, color: theme.colors.textSecondary, border: `1px solid ${theme.colors.border}`, padding: '1rem', borderRadius: theme.radii.lg, fontWeight: 'bold', cursor: 'pointer' }}>
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="col-lg-8">
                        {/* Search Bar */}
                        <div style={{ 
                            background: theme.colors.surface, 
                            padding: '1rem 1.5rem', 
                            borderRadius: theme.radii.xl, 
                            marginBottom: '2rem',
                            boxShadow: theme.shadows.premium,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            border: `1px solid ${theme.colors.border}50`
                        }}>
                            <Search size={22} color={theme.colors.muted} />
                            <input 
                                type="text" 
                                placeholder="Search facilities by name, type, or location..." 
                                style={{ border: 'none', outline: 'none', flex: 1, fontSize: theme.typography.sizes.base, background: 'transparent', color: theme.colors.text }}
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Facilities Table */}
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
                                            <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Facility</th>
                                            <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Type</th>
                                            <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Location</th>
                                            <th style={{ padding: '1.5rem 2rem', fontWeight: theme.typography.weights.bold, color: theme.colors.textSecondary, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center' }}>Management</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredFacilities.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" style={{ textAlign: 'center', padding: '100px', color: theme.colors.muted }}>
                                                    <Building2 size={48} style={{ opacity: 0.1, marginBottom: '1.5rem' }} /><br/>
                                                    No facilities registered in the infrastructure.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredFacilities.map(f => (
                                                <tr key={f.id} style={{ verticalAlign: 'middle', borderBottom: `1px solid ${theme.colors.border}30` }}>
                                                    <td style={{ padding: '1.5rem 2rem' }}>
                                                        <div style={{ fontWeight: theme.typography.weights.bold, color: theme.colors.text, fontSize: '1.1rem' }}>{f.name}</div>
                                                        <a href={f.googleMaps} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.75rem', color: theme.colors.primary, display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', marginTop: '0.4rem', fontWeight: 'bold' }}>
                                                            <Globe size={12} /> View Clinical Location
                                                        </a>
                                                    </td>
                                                    <td style={{ padding: '1.5rem 2rem' }}>
                                                        <span style={{ 
                                                            display: 'inline-block',
                                                            background: f.type === 'Lab' ? theme.colors.secondaryLight : theme.colors.primaryLight,
                                                            color: f.type === 'Lab' ? theme.colors.secondary : theme.colors.primary,
                                                            padding: '0.5rem 1rem',
                                                            borderRadius: theme.radii.full,
                                                            fontSize: '0.8rem',
                                                            fontWeight: 'bold'
                                                        }}>
                                                            {f.type}
                                                        </span>
                                                    </td>
                                                    <td style={{ padding: '1.5rem 2rem' }}>
                                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: theme.colors.textSecondary }}>
                                                            <MapPin size={16} /> {f.location}
                                                        </div>
                                                    </td>
                                                    <td style={{ padding: '1.5rem 2rem', textAlign: 'center' }}>
                                                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                                                            <button 
                                                                onClick={() => { setFormData(f); setIsEditing(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                                                                style={{ background: 'none', border: 'none', color: theme.colors.primary, cursor: 'pointer', padding: '0.5rem', transition: '0.2s' }}
                                                                className="action-btn"
                                                            >
                                                                <Edit size={20} />
                                                            </button>
                                                            <button 
                                                                onClick={() => handleDelete(f.id)}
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
                </div>
            </div>
            
            <style>{`
                input:focus, select:focus {
                    border-color: ${theme.colors.primary} !important;
                    outline: none;
                    background: #fff !important;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                }
                .action-btn:hover {
                    background: ${theme.colors.primaryLight} !important;
                    border-radius: ${theme.radii.md};
                }
                .swal-custom-popup {
                    border-radius: ${theme.radii['2xl']} !important;
                    font-family: ${theme.typography.fontFamily} !important;
                }
            `}</style>
        </div>
    );
};

export default HospitalsManagement;