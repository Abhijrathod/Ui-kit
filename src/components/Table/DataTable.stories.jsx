(function(){})();

import React from 'react';
import { DataTable } from './DataTable';

const columns = [
	{ key: 'id', label: 'ID' },
	{ key: 'name', label: 'Name' },
	{ key: 'status', label: 'Status' },
];

const sampleData = [
	{ id: 1, name: 'Alpha', status: 'open' },
	{ id: 2, name: 'Beta', status: 'closed' },
];

export default {
	title: 'Components/Table/DataTable',
	component: DataTable,
	parameters: { layout: 'padded' },
};

export const Default = { args: { columns, data: sampleData } };

