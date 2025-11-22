import React from 'react';
import { X } from 'lucide-react';
import { colors } from '../../theme/colors';

export const Modal = ({
    isOpen = false,
    title = 'Modal',
    children,
    onClose,
    actions = null,
    size = 'md',
}) => {
    if (!isOpen) return null;

    const sizeStyles = {
        sm: { width: '300px' },
        md: { width: '500px' },
        lg: { width: '700px' },
    };

    return (
        <>
            <div
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                }}
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        ...sizeStyles[size],
                        backgroundColor: colors.surface,
                        borderRadius: '8px',
                        border: `1px solid ${colors.border}`,
                        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '20px',
                            borderBottom: `1px solid ${colors.border}`,
                        }}
                    >
                        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: colors.text }}>
                            {title}
                        </h2>
                        <button
                            onClick={onClose}
                            style={{
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                color: colors.neutral,
                            }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div style={{ padding: '20px' }}>
                        {children}
                    </div>

                    {actions && (
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'flex-end',
                                gap: '12px',
                                padding: '20px',
                                borderTop: `1px solid ${colors.border}`,
                            }}
                        >
                            {actions}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
