import React from 'react';
import { colors } from '../../theme/colors';

export const StatusIndicator = ({ status = 'healthy', label = 'Status' }) => {
    const STATUS_MAP = {
        healthy: { color: colors.low, pulse: false },
        warning: { color: colors.medium, pulse: false },
        critical: { color: colors.critical, pulse: true },
        monitoring: { color: colors.info, pulse: true },
    };
    const config = STATUS_MAP[status];

    return (
        <div className="flex items-center gap-2">
            <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
            <div
                style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: config.color,
                    animation: config.pulse ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none',
                }}
            />
            <span style={{ fontSize: '12px', color: colors.text }}>
                {label}
            </span>
        </div>
    );
};
