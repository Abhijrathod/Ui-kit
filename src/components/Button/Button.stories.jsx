(function () {
// story file added
})();

import React from 'react';
import { Button } from './Button';

export default {
	title: 'Components/Button',
	component: Button,
	parameters: { layout: 'centered' },
	argTypes: {
		variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
		disabled: { control: 'boolean' },
	},
};

export const Primary = {
	args: { children: 'Primary', variant: 'primary' },
};

export const Secondary = {
	args: { children: 'Secondary', variant: 'secondary' },
};

export const Disabled = {
	args: { children: 'Disabled', disabled: true },
};
