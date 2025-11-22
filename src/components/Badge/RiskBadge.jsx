import React from 'react';
import { AlertTriangle, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { colors } from '../../theme/colors';

const SEVERITY_MAP = {
  critical: { bg: colors.critical, icon: AlertTriangle },
  high: { bg: colors.high, icon: AlertCircle },
  medium: { bg: colors.medium, icon: AlertCircle },
  low: { bg: colors.low, icon: CheckCircle },
  info: { bg: colors.info, icon: Info },
};

export const RiskBadge = ({ severity = 'medium', label = 'Badge' }) => {
  const config = SEVERITY_MAP[severity];
  const Icon = config.icon;
  const textColor = severity === 'medium' ? '#000' : '#fff';

  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md"
      style={{ backgroundColor: config.bg }}
    >
      <Icon size={14} style={{ color: textColor }} />
      <span style={{ fontSize: '12px', fontWeight: 600, color: textColor }}>
        {label}
      </span>
    </div>
  );
};