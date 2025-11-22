import React from 'react';
import { colors } from '../../theme/colors';

export const AttackPathVisualization = ({
    nodes = [],
    title = 'Attack Path',
}) => {
    const defaultNodes = [
        { id: 1, label: 'Initial Access', severity: 'critical', x: 15, y: 50 },
        { id: 2, label: 'Privilege Escalation', severity: 'high', x: 40, y: 50 },
        { id: 3, label: 'Lateral Movement', severity: 'high', x: 65, y: 50 },
        { id: 4, label: 'Data Exfiltration', severity: 'critical', x: 90, y: 50 },
    ];

    const displayNodes = nodes.length > 0 ? nodes : defaultNodes;
    const severityMap = { critical: colors.critical, high: colors.high };

    return (
        <div>
            {title && (
                <div style={{ fontSize: '13px', fontWeight: 600, color: colors.text, marginBottom: '12px' }}>
                    {title}
                </div>
            )}
            <svg
                width="100%"
                height="140"
                style={{
                    backgroundColor: colors.bg,
                    borderRadius: '8px',
                    border: `1px solid ${colors.border}`,
                }}
            >
                {displayNodes.map((node, idx) => {
                    if (idx === displayNodes.length - 1) return null;
                    const next = displayNodes[idx + 1];
                    return (
                        <line
                            key={`line-${idx}`}
                            x1={`${node.x}%`}
                            y1="70"
                            x2={`${next.x}%`}
                            y2="70"
                            stroke={colors.border}
                            strokeWidth="1"
                            strokeDasharray="4"
                        />
                    );
                })}

                {displayNodes.map((node) => {
                    const color = severityMap[node.severity];
                    return (
                        <g key={node.id}>
                            <circle cx={`${node.x}%`} cy="70" r="18" fill={color} opacity="0.15" />
                            <circle
                                cx={`${node.x}%`}
                                cy="70"
                                r="14"
                                fill="none"
                                stroke={color}
                                strokeWidth="2"
                            />
                            <text
                                x={`${node.x}%`}
                                y="75"
                                textAnchor="middle"
                                fill={colors.text}
                                fontSize="11"
                                fontWeight="600"
                            >
                                {node.id}
                            </text>
                            <text
                                x={`${node.x}%`}
                                y="100"
                                textAnchor="middle"
                                fill={colors.neutral}
                                fontSize="10"
                            >
                                {node.label}
                            </text>
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};
