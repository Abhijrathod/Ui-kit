import React, { useState } from 'react';
import { Shield, AlertTriangle as AlertNav, Lock, Activity, Settings, LogOut } from 'lucide-react';
import { colors } from '../../theme/colors';

const MENU_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'threats', label: 'Threats', icon: AlertNav },
    { id: 'posture', label: 'Cloud Posture', icon: Shield },
    { id: 'identity', label: 'Identity & Access', icon: Lock },
    { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar = ({ onMenuClick }) => {
    const [active, setActive] = useState('dashboard');

    return (
        <div
            style={{
                width: '240px',
                backgroundColor: colors.surface,
                borderRight: `1px solid ${colors.border}`,
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            <div
                style={{
                    padding: '20px',
                    borderBottom: `1px solid ${colors.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                }}
            >
                <Shield size={28} style={{ color: colors.info }} />
                <span style={{ fontSize: '18px', fontWeight: 700, color: colors.text }}>
                    Siege
                </span>
            </div>

            <nav style={{ flex: 1, padding: '16px', overflow: 'auto' }}>
                {MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = active === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => {
                                setActive(item.id);
                                onMenuClick?.(item.id);
                            }}
                            style={{
                                width: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '12px',
                                marginBottom: '8px',
                                backgroundColor: isActive ? colors.info : 'transparent',
                                color: isActive ? '#000' : colors.neutral,
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                fontSize: '13px',
                                fontWeight: 500,
                            }}
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            <div
                style={{
                    padding: '16px',
                    borderTop: `1px solid ${colors.border}`,
                    display: 'flex',
                    gap: '12px',
                }}
            >
                <button
                    style={{
                        flex: 1,
                        padding: '10px',
                        backgroundColor: colors.border,
                        color: colors.neutral,
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                    }}
                >
                    <LogOut size={14} />
                    Logout
                </button>
            </div>
        </div>
    );
};
