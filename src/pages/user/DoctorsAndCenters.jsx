import React, { useEffect, useState } from 'react';
import { User, MapPin, Phone, Mail, Award, Building2, Globe, ArrowUpRight, Search, ShieldCheck, ArrowLeft } from 'lucide-react';
import theme from '../../theme';
import { useNavigate } from 'react-router-dom';

const DoctorsAndCenters = () => {
    const navigate = useNavigate();
    const [doctors] = useState(() => JSON.parse(localStorage.getItem('all_doctors')) || []);
    const [hospitals] = useState(() => JSON.parse(localStorage.getItem('all_hospitals')) || []);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredDoctors = doctors.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        doc.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredHospitals = hospitals.filter(hosp => 
        hosp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        hosp.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ background: theme.colors.background, minHeight: '100vh', padding: '120px 1.5rem 80px' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                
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
                        <ShieldCheck size={16} /> Verified Resources
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '0.5rem' }}>Medical Directory</h1>
                    <p style={{ color: theme.colors.textSecondary, fontSize: '1.1rem' }}>Find trusted specialists and clinical centers for your lung health.</p>
                </div>


                {/* Search Bar */}
                <div style={{ 
                    background: theme.colors.surface, 
                    padding: '1rem 1.5rem', 
                    borderRadius: theme.radii.xl, 
                    marginBottom: '4rem',
                    boxShadow: theme.shadows.premium,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    border: `1px solid ${theme.colors.border}50`
                }}>
                    <Search size={22} color={theme.colors.muted} />
                    <input 
                        type="text" 
                        placeholder="Search for doctors, specialties, or medical centers..." 
                        style={{ border: 'none', outline: 'none', flex: 1, fontSize: '1.1rem', background: 'transparent', color: theme.colors.text }}
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Doctors Section */}
                <div style={{ marginBottom: '5rem' }}>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.bold, color: theme.colors.text, marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <User size={28} color={theme.colors.primary} /> Specialized Practitioners
                    </h2>
                    <div className="row g-4">
                        {filteredDoctors.length > 0 ? filteredDoctors.map((doc, i) => (
                            <div className="col-lg-4 col-md-6" key={i}>
                                <div style={{
                                    background: theme.colors.surface,
                                    borderRadius: theme.radii['2xl'],
                                    padding: '2.5rem',
                                    boxShadow: theme.shadows.premium,
                                    height: '100%',
                                    border: `1px solid ${theme.colors.border}50`,
                                    transition: theme.transitions.default,
                                    display: 'flex',
                                    flexDirection: 'column'
                                }} className="directory-card">
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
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
                                            <h4 style={{ fontSize: '1.1rem', fontWeight: theme.typography.weights.bold, margin: 0 }}>{doc.name}</h4>
                                            <div style={{ color: theme.colors.primary, fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '2px' }}>
                                                <Award size={14} /> {doc.specialty}
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto', paddingTop: '1.5rem', borderTop: `1px solid ${theme.colors.border}30` }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: theme.colors.textSecondary }}>
                                            <Phone size={16} color={theme.colors.muted} /> {doc.phone}
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: theme.colors.textSecondary }}>
                                            <Mail size={16} color={theme.colors.muted} /> {doc.email}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )) : <div className="col-12 text-center text-muted py-5">No practitioners found matching your search.</div>}
                    </div>
                </div>

                {/* Centers Section */}
                <div>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: theme.typography.weights.bold, color: theme.colors.text, marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Building2 size={28} color={theme.colors.secondary} /> Clinical Facilities
                    </h2>
                    <div className="row g-4">
                        {filteredHospitals.length > 0 ? filteredHospitals.map((hosp, i) => (
                            <div className="col-lg-4 col-md-6" key={i}>
                                <div style={{
                                    background: theme.colors.surface,
                                    borderRadius: theme.radii['2xl'],
                                    padding: '2.5rem',
                                    boxShadow: theme.shadows.premium,
                                    height: '100%',
                                    border: `1px solid ${theme.colors.border}50`,
                                    transition: theme.transitions.default,
                                    display: 'flex',
                                    flexDirection: 'column'
                                }} className="directory-card">
                                    <div style={{ marginBottom: '1.5rem' }}>
                                        <span style={{ 
                                            fontSize: '0.75rem', 
                                            fontWeight: 'bold', 
                                            color: hosp.type === 'Lab' ? theme.colors.secondary : theme.colors.primary, 
                                            background: hosp.type === 'Lab' ? theme.colors.secondaryLight : theme.colors.primaryLight, 
                                            padding: '4px 12px', 
                                            borderRadius: theme.radii.full,
                                            textTransform: 'uppercase'
                                        }}>{hosp.type}</span>
                                        <h4 style={{ fontSize: '1.25rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginTop: '1rem', margin: '1rem 0 0.5rem' }}>{hosp.name}</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: theme.colors.textSecondary }}>
                                            <MapPin size={16} color={theme.colors.muted} /> {hosp.location}
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => window.open(hosp.googleMaps, '_blank')}
                                        style={{
                                            marginTop: 'auto',
                                            width: '100%',
                                            padding: '0.875rem',
                                            background: theme.colors.background,
                                            color: theme.colors.text,
                                            border: `1px solid ${theme.colors.border}`,
                                            borderRadius: theme.radii.lg,
                                            fontWeight: 'bold',
                                            fontSize: '0.9rem',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            transition: theme.transitions.default
                                        }}
                                        className="map-btn"
                                    >
                                        <Globe size={18} /> View on Map <ArrowUpRight size={16} />
                                    </button>
                                </div>
                            </div>
                        )) : <div className="col-12 text-center text-muted py-5">No centers found matching your search.</div>}
                    </div>
                </div>
            </div>

            <style>{`
                .directory-card:hover {
                    transform: translateY(-8px);
                    border-color: ${theme.colors.primary}30 !important;
                }
                .map-btn:hover {
                    background: ${theme.colors.primary} !important;
                    color: #fff !important;
                    border-color: ${theme.colors.primary} !important;
                }
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    box-shadow: 0 0 0 4px ${theme.colors.primary}15 !important;
                }
                @media (max-width: 992px) {
                    h1 { fontSize: 2rem !important; }
                }
                @media (max-width: 768px) {
                    h1 { fontSize: 1.75rem !important; }
                    .directory-card { padding: 1.5rem !important; }
                }
            `}</style>
        </div>
    );
};

export default DoctorsAndCenters;