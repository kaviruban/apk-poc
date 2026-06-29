import React from 'react';

export const ScheduleIcon: React.FC<{ className?: string }> = ({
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
			<g clipPath='url(#clip0_3301_4078)'>
				<path
					d='M10.875 14.25L12.375 15.75L15.75 12.375M16.4889 9.41241C16.4963 9.27588 16.5 9.13838 16.5 9C16.5 4.85786 13.1421 1.5 9 1.5C4.85786 1.5 1.5 4.85786 1.5 9C1.5 13.0766 4.75238 16.3935 8.80387 16.4975M9 4.5V9L11.8038 10.4019'
					stroke='currentColor'
					strokeWidth='1.35'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
			</g>
			<defs>
				<clipPath id='clip0_3301_4078'>
					<rect width='18' height='18' fill='white' />
				</clipPath>
			</defs>
		</svg>
	);
};
