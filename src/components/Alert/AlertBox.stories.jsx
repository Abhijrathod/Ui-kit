import { AlertBox } from './AlertBox';

export default {
  title: 'Components/Alert/AlertBox',
  component: AlertBox,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['critical', 'warning', 'success', 'info'],
    },
    title: { control: 'text' },
    message: { control: 'text' },
  },
};

export const Critical = {
  args: {
    type: 'critical',
    title: 'Critical Vulnerability',
    message: 'Unpatched RCE in production workload',
  },
};

export const Warning = {
  args: {
    type: 'warning',
    title: 'Misconfiguration',
    message: 'S3 bucket publicly accessible',
  },
};

export const Success = {
  args: {
    type: 'success',
    title: 'Resolved',
    message: 'All compliance issues addressed',
  },
};

export const Info = {
  args: {
    type: 'info',
    title: 'New Scan',
    message: 'Cloud posture assessment completed',
  },
};

export const AllTypes = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
      <AlertBox type="critical" title="Critical Vulnerability" message="Unpatched RCE in production workload" />
      <AlertBox type="warning" title="Misconfiguration" message="S3 bucket publicly accessible" />
      <AlertBox type="success" title="Resolved" message="All compliance issues addressed" />
      <AlertBox type="info" title="New Scan" message="Cloud posture assessment completed" />
    </div>
  ),
};