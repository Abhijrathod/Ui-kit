import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { colors } from '../../theme/colors';

export const AlertBox = ({ type = 'info', title = 'Alert', message = '' }) => {
  const TYPE_MAP = {
    critical: { icon: AlertTriangle, color: colors.critical, bg: 'rgba(255, 59, 48, 0.1)' },
    warning: { icon: AlertCircle, color: colors.high, bg: 'rgba(255, 149, 0, 0.1)' },
    success: { icon: CheckCircle, color: colors.low, bg: 'rgba(52, 199, 89, 0.1)' },
    info: { icon: Info, color: colors.info, bg: 'rgba(0, 180, 216, 0.1)' },
  };
  const config = TYPE_MAP[type];
  const Icon = config.icon;

  return (
    <div
      style={{
        backgroundColor: config.bg,
        border: `1px solid ${config.color}`,
      }}
      className="p-4 rounded-lg"
    >
      <div className="flex gap-3">
        <Icon
          size={16}
          style={{
            color: config.color,
            marginTop: '2px',
            flexShrink: 0,
          }}
        />
        <div>
          <div
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: config.color,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: '12px',
              color: colors.text,
              marginTop: '4px',
            }}
          >
            {message}
          </div>
        </div>
      </div>
    </div>
  );
};