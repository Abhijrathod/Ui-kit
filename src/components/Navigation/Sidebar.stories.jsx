(function(){})();

import React from 'react';
import { Sidebar } from './Sidebar';

export default {
	title: 'Components/Navigation/Sidebar',
	component: Sidebar,
	parameters: { layout: 'fullscreen' },
};

export const Default = {
	render: (args) => (
		<div style={{ display: 'flex', height: '100vh' }}>
			<Sidebar {...args} />
		</div>
	),
};

