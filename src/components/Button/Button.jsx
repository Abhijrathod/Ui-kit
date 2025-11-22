import React from 'react';
import { colors } from '../../theme/colors';

const VARIANT_STYLES = {
    primary: {
        bg: colors.info,
        text: '#000',
        hover: 'rgba(0, 180, 216, 0.8)',
    },
    secondary: {
        bg: colors.surface,
        text: colors.text,
        hover: colors.border,
    },
    danger: {
        bg: colors.critical,
        text: '#fff',
        hover: 'rgba(255, 59, 48, 0.8)',
    },
};

export const Button = ({
    children = 'Button',
    variant = 'primary',
    disabled = false,
    size = 'md',
    onClick,
    fullWidth = false,
}) => {
    const style = VARIANT_STYLES[variant];
    const sizeStyles = {
        sm: { padding: '6px 12px', fontSize: '12px' },
        md: { padding: '10px 16px', fontSize: '14px' },
        lg: { padding: '14px 24px', fontSize: '16px' },
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            style={{
                ...sizeStyles[size],
                backgroundColor: disabled ? colors.neutral : style.bg,
                color: style.text,
                border: `1px solid ${disabled ? colors.border : style.bg}`,
                borderRadius: '6px',
                fontWeight: 600,
                cursor: disabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s ease',
                opacity: disabled ? 0.5 : 1,
                width: fullWidth ? '100%' : 'auto',
            }}
            onMouseEnter={(e) => {
                if (!disabled) {
                    e.currentTarget.style.backgroundColor = style.hover;
                    e.currentTarget.style.transform = 'translateY(-2px)';
                }
            }}
            onMouseLeave={(e) => {
                if (!disabled) {
                    e.currentTarget.style.backgroundColor = style.bg;
                    e.currentTarget.style.transform = 'translateY(0)';
                }
            }}
        >
            {children}
        </button>
    );
};
