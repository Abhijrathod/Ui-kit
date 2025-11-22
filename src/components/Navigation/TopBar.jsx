import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { colors } from '../../theme/colors';

export const TopBar = ({ title = 'Siege.one', onSearch }) => {
    return (
        <div
            style={{
                height: '64px',
                backgroundColor: colors.surface,
                borderBottom: `1px solid ${colors.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
            }}
        >
            <h1 style={{ fontSize: '20px', fontWeight: 700, color: colors.text, margin: 0 }}>
                {title}
            </h1>

            <div style={{ flex: 1, maxWidth: '400px', margin: '0 32px' }}>
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 12px',
                        backgroundColor: colors.bg,
                        borderRadius: '6px',
                        border: `1px solid ${colors.border}`,
                    }}
                >
                    <Search size={16} style={{ color: colors.neutral }} />
                    <input
                        type="text"
                        placeholder="Search vulnerabilities..."
                        onChange={(e) => onSearch?.(e.target.value)}
                        style={{
                            flex: 1,
                            backgroundColor: 'transparent',
                            border: 'none',
                            color: colors.text,
                            fontSize: '13px',
                            outline: 'none',
                        }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: colors.neutral,
                        position: 'relative',
                    }}
                >
                    <Bell size={20} />
                    <span
                        style={{
                            position: 'absolute',
                            top: '-4px',
                            right: '-4px',
                            width: '8px',
                            height: '8px',
                            backgroundColor: colors.critical,
                            borderRadius: '50%',
                        }}
                    />
                </button>

                <button
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: colors.neutral,
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: colors.border,
                    }}
                >
                    <User size={18} />
                </button>
            </div>
        </div>
    );
};
