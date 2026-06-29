import React from 'react';

export const MapIcon: React.FC<{ className?: string }> = ({
	className = '',
}) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
			className={className}
		>
			<g clipPath='url(#clip0_3301_4074)'>
				<path
					d='M6.75 13.5L1.5 16.5V4.5L6.75 1.5M6.75 13.5L12 16.5M6.75 13.5V1.5M12 16.5L16.5 13.5V1.5L12 4.5M12 16.5V4.5M12 4.5L6.75 1.5'
					stroke='currentColor'
					strokeWidth='1.125'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
			</g>
			<defs>
				<clipPath id='clip0_3301_4074'>
					<rect width='18' height='18' fill='white' />
				</clipPath>
			</defs>
		</svg>
	);
};
