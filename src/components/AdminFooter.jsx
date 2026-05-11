import React from 'react';
import theme from '../theme';

const AdminFooter = () => (
    <footer style={{ 
        background: theme.colors.background, 
        borderTop: `1px solid ${theme.colors.border}`, 
        padding: '1.5rem 0',
        marginTop: 'auto'
    }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ color: theme.colors.textSecondary, fontSize: theme.typography.sizes.xs }}>
                    © {new Date().getFullYear()} <span style={{ color: theme.colors.primary, fontWeight: theme.typography.weights.bold }}>LungCare Admin</span> • Infrastructure v2.4.0
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: theme.typography.sizes.xs }}>
                        <div style={{ width: '8px', height: '8px', background: theme.colors.success, borderRadius: '50%', boxShadow: `0 0 10px ${theme.colors.success}` }} />
                        <span style={{ fontWeight: theme.typography.weights.semibold, color: theme.colors.text }}>Systems Nominal</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: theme.typography.sizes.xs }}>
                        <span style={{ color: theme.colors.muted }}>Cloud Node:</span>
                        <span style={{ fontWeight: theme.typography.weights.bold, color: theme.colors.primary }}>SECURE-ACTIVE</span>
                    </div>
                </div>
            </div>
        </div>
    </footer>
);

export default AdminFooter;