import React from 'react';
import { AlertTriangle as AlertIcon } from 'lucide-react';
import { colors } from '../../theme/colors';

export const DataCard = ({
    icon: Icon = AlertIcon,
    label = 'Metric',
    value = '0',
    trend = 0,
}) => {
    const isPositive = trend > 0;

    return (
        <div
            style={{
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                borderRadius: '8px',
                padding: '16px',
            }}
        >
            <div className="flex items-start justify-between mb-3">
                <div style={{ color: colors.info }}>
                    <Icon size={18} />
                </div>
                {trend !== 0 && (
                    <div
                        style={{
                            fontSize: '11px',
                            color: isPositive ? colors.low : colors.critical,
                        }}
                    >
                        {isPositive ? '+' : ''}{trend}%
                    </div>
                )}
            </div>
            <div style={{ fontSize: '12px', color: colors.neutral, marginBottom: '4px' }}>
                {label}
            </div>
            <div
                style={{
                    fontSize: '24px',
                    fontWeight: 700,
                    color: colors.text,
                }}
            >
                {value}
            </div>
        </div>
    );
};
