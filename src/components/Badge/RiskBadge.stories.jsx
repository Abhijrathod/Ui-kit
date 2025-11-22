import React from 'react';
import { RiskBadge } from './RiskBadge';

export default {
  title: 'Components/Badge/RiskBadge',
  component: RiskBadge,
  parameters: {
    layout: 'centered',
    backgrounds: { default: 'dark' },
  },
  argTypes: {
    severity: { control: 'select', options: ['critical', 'high', 'medium', 'low', 'info'] },
    label: { control: 'text' },
  },
};

export const Default = {
  args: {
    severity: 'critical',
    label: 'Critical',
  },
};

export const AllSeverities = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <RiskBadge severity="critical" label="Critical" />
      <RiskBadge severity="high" label="High" />
      <RiskBadge severity="medium" label="Medium" />
      <RiskBadge severity="low" label="Low" />
      <RiskBadge severity="info" label="Info" />
    </div>
  ),
};