import React from 'react';

export const RemovedTickIcon: React.FC<{
	className: string;
}> = ({ className = '' }) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
		>
			<path
				d='M14.6667 4.39999L6.60002 12.4667L2.93335 8.79999'
				stroke='white'
				stroke-width='1.46667'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
		</svg>
	);
};
