import React from 'react';
import { colors } from '../../theme/colors';

export const FilterChip = ({ label = 'Filter', active = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: active ? colors.info : colors.surface,
        color: active ? '#000' : colors.text,
        border: `1px solid ${active ? colors.info : colors.border}`,
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.opacity = '0.9';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.opacity = '1';
      }}
    >
      {label}
    </button>
  );
};