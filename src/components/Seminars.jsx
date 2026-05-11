import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Calendar, MapPin, User, CheckCircle, Ticket, Info, Clock, X } from 'lucide-react';
import theme from '../theme';

const Seminars = () => {
    const [seminars] = useState(() => {
        const savedSeminars = localStorage.getItem('global_seminars');
        if (savedSeminars) {
            return JSON.parse(savedSeminars);
        }
        return [
            { id: 1, name: "Smoking Awareness & Lung Health", time: "Oct 25, 2026 – 7:00 PM", location: "Hilton Grand Nile Tower", speaker: "Dr. Gruen Von Behrens" }
        ];
    });

    const [registeredIds, setRegisteredIds] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedSeminar, setSelectedSeminar] = useState(null);

    const handleOpenModal = (seminar) => {
        setSelectedSeminar(seminar);
        setShowModal(true);
    };

    const handleConfirmRegistration = (e) => {
        e.preventDefault();
        setShowModal(false);

        Swal.fire({
            title: 'Registration Confirmed',
            text: `Your seat for ${selectedSeminar.name} has been reserved. Check your email for the ticket.`,
            icon: 'success',
            confirmButtonColor: theme.colors.primary,
            customClass: {
                popup: 'swal-custom-popup'
            }
        });

        setRegisteredIds([...registeredIds, selectedSeminar.id]);
    };

    return (
        <section style={{ padding: '100px 0', background: theme.colors.surface }} id="seminars">
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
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
                        <Calendar size={16} /> Live Education
                    </div>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: theme.typography.weights.extrabold, color: theme.colors.text, marginBottom: '1rem' }}>Upcoming Seminars</h2>
                    <p style={{ color: theme.colors.textSecondary, maxWidth: '600px', margin: '0 auto' }}>Join our expert-led sessions to learn more about lung health and modern prevention techniques.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
                    {seminars.map((seminar) => (
                        <div key={seminar.id} style={{
                            background: theme.colors.background,
                            borderRadius: theme.radii['2xl'],
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: theme.shadows. premium,
                            transition: theme.transitions.default,
                            border: `1px solid ${theme.colors.border}50`
                        }} className="seminar-card">
                            <div style={{ padding: '2.5rem', flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: theme.colors.primary, marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 'bold' }}>
                                            <Clock size={16} /> {seminar.time}
                                        </div>
                                        <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.bold, color: theme.colors.text, margin: 0 }}>{seminar.name}</h3>
                                    </div>
                                    <div style={{ background: theme.colors.surface, padding: '0.5rem 1rem', borderRadius: theme.radii.lg, border: `1px solid ${theme.colors.border}` }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: theme.colors.textSecondary }}>STATUS: </span>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: theme.colors.success }}>OPEN</span>
                                    </div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: theme.radii.md, display: 'flex', alignItems: 'center', justifyCenter: 'center', color: theme.colors.primary, boxShadow: theme.shadows.sm }}>
                                            <MapPin size={20} style={{ margin: 'auto' }} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: theme.colors.textSecondary, fontWeight: 'bold' }}>LOCATION</div>
                                            <div style={{ fontSize: '0.95rem', fontWeight: theme.typography.weights.semibold }}>{seminar.location}</div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ width: '40px', height: '40px', background: '#fff', borderRadius: theme.radii.md, display: 'flex', alignItems: 'center', justifyCenter: 'center', color: theme.colors.primary, boxShadow: theme.shadows.sm }}>
                                            <User size={20} style={{ margin: 'auto' }} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.75rem', color: theme.colors.textSecondary, fontWeight: 'bold' }}>SPEAKER</div>
                                            <div style={{ fontSize: '0.95rem', fontWeight: theme.typography.weights.semibold }}>{seminar.speaker}</div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => !registeredIds.includes(seminar.id) && handleOpenModal(seminar)}
                                    style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: registeredIds.includes(seminar.id) ? theme.colors.success : theme.colors.primary,
                                        color: '#fff',
                                        border: 'none',
                                        borderRadius: theme.radii.xl,
                                        fontWeight: theme.typography.weights.bold,
                                        fontSize: theme.typography.sizes.base,
                                        cursor: registeredIds.includes(seminar.id) ? 'default' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.75rem',
                                        transition: theme.transitions.default,
                                        boxShadow: theme.shadows. premium
                                    }}
                                >
                                    {registeredIds.includes(seminar.id) ? (
                                        <><CheckCircle size={20} /> Successfully Registered</>
                                    ) : (
                                        <><Ticket size={20} /> Register for Free</>
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Registration Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(15, 24, 42, 0.8)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000,
                    padding: '1.5rem'
                }}>
                    <div style={{
                        background: theme.colors.surface,
                        width: '100%',
                        maxWidth: '500px',
                        borderRadius: theme.radii['2xl'],
                        boxShadow: theme.shadows.xl,
                        overflow: 'hidden',
                        position: 'relative'
                    }}>
                        <button 
                            onClick={() => setShowModal(false)}
                            style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: theme.colors.muted, cursor: 'pointer' }}
                        >
                            <X size={24} />
                        </button>
                        
                        <div style={{ padding: '3rem' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: theme.typography.weights.extrabold, marginBottom: '0.5rem' }}>Join Seminar</h3>
                            <p style={{ color: theme.colors.textSecondary, fontSize: '0.95rem', marginBottom: '2.5rem' }}>{selectedSeminar?.name}</p>

                            <form onSubmit={handleConfirmRegistration}>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>FULL NAME</label>
                                    <input type="text" placeholder="John Doe" required style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} />
                                </div>
                                <div style={{ marginBottom: '2rem' }}>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 'bold', color: theme.colors.textSecondary, marginBottom: '0.5rem' }}>EMAIL ADDRESS</label>
                                    <input type="email" placeholder="john@example.com" required style={{ width: '100%', padding: '0.875rem', borderRadius: theme.radii.lg, border: `1.5px solid ${theme.colors.border}`, background: theme.colors.background }} />
                                </div>

                                <button type="submit" style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: theme.colors.primary,
                                    color: '#fff',
                                    border: 'none',
                                    borderRadius: theme.radii.lg,
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    boxShadow: theme.shadows.premium
                                }}>Confirm Registration</button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .seminar-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 20px 40px rgba(0,0,0,0.08) !important;
                }
                .swal-custom-popup {
                    border-radius: ${theme.radii['2xl']} !important;
                }
                input:focus {
                    border-color: ${theme.colors.primary} !important;
                    outline: none;
                    background: #fff !important;
                }
                @media (max-width: 992px) {
                    #seminars { padding: 80px 0 !important; }
                    #seminars h2 { fontSize: 2rem !important; }
                }
                @media (max-width: 768px) {
                    .seminar-card > div { padding: 1.5rem !important; }
                    .seminar-card h3 { fontSize: 1.25rem !important; }
                }
            `}</style>
        </section>
    );
};

export default Seminars;