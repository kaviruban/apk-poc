import React from 'react';

export const CheckoutTickIcon: React.FC<{
	className: string;
}> = ({ className = '' }) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='11'
			height='8'
			viewBox='0 0 11 8'
			fill='none'
			className={className}
		>
			<path
				d='M9.63889 0.75L3.52778 6.86111L0.75 4.08333'
				stroke='#4F39F6'
				stroke-width='1.5'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
		</svg>
	);
};
