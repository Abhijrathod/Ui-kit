(function(){})();

import React from 'react';
import { TextField } from './TextField';

export default {
	title: 'Components/Input/TextField',
	component: TextField,
	parameters: { layout: 'centered' },
	argTypes: { label: { control: 'text' }, placeholder: { control: 'text' }, error: { control: 'boolean' } },
};

export const Empty = { args: { label: 'Name', placeholder: 'Enter name' } };

export const WithError = { args: { label: 'Email', placeholder: 'name@example.com', error: true, errorMessage: 'Invalid email' } };

