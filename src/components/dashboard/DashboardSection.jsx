import React from 'react';
import theme from '../../theme';

const DashboardSection = ({ title, children, style }) => (
    <section
        style={{
            background: theme.colors.surface,
            borderRadius: theme.radii.lg,
            boxShadow: theme.shadows.card,
            padding: theme.spacing.xl,
            marginBottom: theme.spacing.xl,
            ...style,
        }}
        aria-label={title}
    >
        {title && (
            <h2
                style={{
                    fontWeight: theme.typography.fontWeightBold,
                    color: theme.colors.primary,
                    marginBottom: theme.spacing.lg,
                    fontSize: theme.typography.heading.h3,
                }}
            >
                {title}
            </h2>
        )}
        {children}
    </section>
);

export default DashboardSection;
