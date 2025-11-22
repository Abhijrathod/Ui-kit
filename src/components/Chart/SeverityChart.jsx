import React from 'react';
import { colors } from '../../theme/colors';

export const SeverityChart = ({ data = [] }) => {
    const defaultData = [
        { severity: 'Critical', count: 12, color: colors.critical },
        { severity: 'High', count: 28, color: colors.high },
        { severity: 'Medium', count: 45, color: colors.medium },
        { severity: 'Low', count: 89, color: colors.low },
    ];

    const chartData = data.length > 0 ? data : defaultData;
    const total = chartData.reduce((sum, d) => sum + d.count, 0);

    return (
        <div style={{ width: '100%' }}>
            {chartData.map((item) => (
                <div key={item.severity} style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '12px', color: colors.text, fontWeight: 500 }}>
                            {item.severity}
                        </span>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: colors.text }}>
                            {item.count}
                        </span>
                    </div>
                    <div
                        style={{
                            width: '100%',
                            height: '8px',
                            backgroundColor: colors.border,
                            borderRadius: '4px',
                            overflow: 'hidden',
                        }}
                    >
                        <div
                            style={{
                                width: `${(item.count / total) * 100}%`,
                                height: '100%',
                                backgroundColor: item.color,
                                transition: 'width 0.3s ease',
                            }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};
