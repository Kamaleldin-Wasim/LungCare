import React from 'react';
import theme from '../../theme';

const StatCard = ({ icon, label, value }) => {
    return (
        <div
            style={{
                background: theme.colors.surface,
                borderRadius: theme.radii['2xl'],
                padding: '2.5rem',
                boxShadow: theme.shadows.premium,
                border: `1px solid ${theme.colors.border}50`,
                transition: theme.transitions.default,
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden'
            }}
            className="stat-card"
        >
            {/* Background Decoration */}
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: theme.colors.primary + '05',
                borderRadius: '50%',
                zIndex: 0
            }} />

            <div style={{
                width: '48px',
                height: '48px',
                background: theme.colors.primaryLight,
                color: theme.colors.primary,
                borderRadius: theme.radii.lg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1
            }}>
                {icon}
            </div>

            <div style={{ zIndex: 1 }}>
                <h2 style={{
                    fontSize: theme.typography.sizes['3xl'],
                    fontWeight: theme.typography.weights.extrabold,
                    color: theme.colors.text,
                    margin: 0,
                    lineHeight: 1
                }}>{value}</h2>
                <p style={{
                    fontSize: theme.typography.sizes.sm,
                    fontWeight: theme.typography.weights.semibold,
                    color: theme.colors.textSecondary,
                    marginTop: '0.5rem',
                    margin: 0
                }}>{label}</p>
            </div>

            <style>{`
                .stat-card:hover {
                    transform: translateY(-5px);
                    border-color: ${theme.colors.primary}30 !important;
                }
            `}</style>
        </div>
    );
};

export default StatCard;
