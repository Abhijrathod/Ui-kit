(function(){})();

import React from 'react';
import { DataCard } from './DataCard';

export default {
	title: 'Components/Card/DataCard',
	component: DataCard,
	parameters: { layout: 'centered' },
	argTypes: { label: { control: 'text' }, value: { control: 'text' }, trend: { control: 'number' } },
};

export const Default = {
	args: { label: 'Alerts', value: '42', trend: 5 },
};

