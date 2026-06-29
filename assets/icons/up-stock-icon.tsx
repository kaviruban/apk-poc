import React from 'react';

export const UpStockIcon: React.FC<{ className: string }> = ({
	className = '',
}) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='12'
			height='12'
			viewBox='0 0 12 12'
			fill='none'
			className={className}
		>
			<g clipPath='url(#clip0_4092_166998)'>
				<path
					d='M8 3.5H11V6.5'
					stroke='#00A63E'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
				<path
					d='M11 3.5L6.75 7.75L4.25 5.25L1 8.5'
					stroke='#00A63E'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
			</g>
			<defs>
				<clipPath id='clip0_4092_166998'>
					<rect width='12' height='12' fill='white' />
				</clipPath>
			</defs>
		</svg>
	);
};
