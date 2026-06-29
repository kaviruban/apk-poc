import React from 'react';

export const XstoreLineIcon: React.FC<{
	className: string;
}> = ({ className = '' }) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='156'
			height='1'
			viewBox='0 0 156 1'
			fill='none'
			className={className}
		>
			<path
				d='M0.25 0.25L155.75 0.250014'
				stroke='url(#paint0_linear_1150_1438)'
				stroke-width='0.5'
				stroke-linecap='round'
			/>
			<defs>
				<linearGradient
					id='paint0_linear_1150_1438'
					x1='0.25'
					y1='0.75'
					x2='155.75'
					y2='0.750014'
					gradientUnits='userSpaceOnUse'
				>
					<stop stop-color='#F5F5F5' />
					<stop offset='1' stop-color='#3D3D3D' />
				</linearGradient>
			</defs>
		</svg>
	);
};
