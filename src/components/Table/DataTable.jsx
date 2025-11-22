import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { colors } from '../../theme/colors';

export const DataTable = ({
    columns = [],
    data = [],
    onRowClick = null,
}) => {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (key) => {
        setSortConfig({
            key,
            direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc',
        });
    };

    const sortedData = [...data].sort((a, b) => {
        if (!sortConfig.key) return 0;
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
    });

    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: `1px solid ${colors.border}` }}>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                onClick={() => col.sortable && handleSort(col.key)}
                                style={{
                                    textAlign: 'left',
                                    padding: '12px',
                                    fontSize: '12px',
                                    fontWeight: 600,
                                    color: colors.text,
                                    cursor: col.sortable ? 'pointer' : 'default',
                                    backgroundColor: colors.surface,
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    {col.label}
                                    {col.sortable && sortConfig.key === col.key && (
                                        sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                    )}
                                </div>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sortedData.map((row, idx) => (
                        <tr
                            key={idx}
                            onClick={() => onRowClick?.(row)}
                            style={{
                                borderBottom: `1px solid ${colors.border}`,
                                cursor: onRowClick ? 'pointer' : 'default',
                                transition: 'background-color 0.2s',
                            }}
                            onMouseEnter={(e) => {
                                if (onRowClick) e.currentTarget.style.backgroundColor = colors.surface;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent';
                            }}
                        >
                            {columns.map((col) => (
                                <td
                                    key={col.key}
                                    style={{
                                        padding: '12px',
                                        fontSize: '13px',
                                        color: colors.text,
                                    }}
                                >
                                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
