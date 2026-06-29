import React from 'react';

export const KebabIcon: React.FC<{ className: string }> = ({
	className = '',
}) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='20'
			height='20'
			viewBox='0 0 20 20'
			fill='none'
		>
			<path
				d='M9.59999 10.4C10.0418 10.4 10.4 10.0418 10.4 9.60001C10.4 9.15818 10.0418 8.80001 9.59999 8.80001C9.15816 8.80001 8.79999 9.15818 8.79999 9.60001C8.79999 10.0418 9.15816 10.4 9.59999 10.4Z'
				stroke='#5F5F5F'
				stroke-width='1.60125'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
			<path
				d='M9.59999 4.80001C10.0418 4.80001 10.4 4.44184 10.4 4.00001C10.4 3.55818 10.0418 3.20001 9.59999 3.20001C9.15816 3.20001 8.79999 3.55818 8.79999 4.00001C8.79999 4.44184 9.15816 4.80001 9.59999 4.80001Z'
				stroke='#5F5F5F'
				stroke-width='1.60125'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
			<path
				d='M9.59999 16C10.0418 16 10.4 15.6418 10.4 15.2C10.4 14.7582 10.0418 14.4 9.59999 14.4C9.15816 14.4 8.79999 14.7582 8.79999 15.2C8.79999 15.6418 9.15816 16 9.59999 16Z'
				stroke='#5F5F5F'
				stroke-width='1.60125'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
		</svg>
	);
};
