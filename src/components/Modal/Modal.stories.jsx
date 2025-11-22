(function(){})();

import React from 'react';
import { Modal } from './Modal';

export default {
	title: 'Components/Modal/Modal',
	component: Modal,
	parameters: { layout: 'centered' },
};

export const Open = {
	render: (args) => (
		<Modal {...args}>
			<div style={{ padding: 8 }}>This is modal content for preview.</div>
		</Modal>
	),
	args: { isOpen: true, title: 'Example Modal' },
};

