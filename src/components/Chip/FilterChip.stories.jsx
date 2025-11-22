import { FilterChip } from './FilterChip';
import { useState } from 'react';

export default {
  title: 'Components/Chip/FilterChip',
  component: FilterChip,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
  },
};

export const Inactive = {
  args: {
    label: 'AWS',
    active: false,
  },
};

export const Active = {
  args: {
    label: 'AWS',
    active: true,
  },
};

export const FilterGroup = {
  render: () => {
    const [active, setActive] = useState({ aws: true, gcp: false, azure: false, k8s: true });

    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <FilterChip
          label="AWS"
          active={active.aws}
          onClick={() => setActive({ ...active, aws: !active.aws })}
        />
        <FilterChip
          label="GCP"
          active={active.gcp}
          onClick={() => setActive({ ...active, gcp: !active.gcp })}
        />
        <FilterChip
          label="Azure"
          active={active.azure}
          onClick={() => setActive({ ...active, azure: !active.azure })}
        />
        <FilterChip
          label="K8s"
          active={active.k8s}
          onClick={() => setActive({ ...active, k8s: !active.k8s })}
        />
      </div>
    );
  },
};