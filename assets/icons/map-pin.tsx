import React from 'react';

export const MapPinIcon: React.FC<{ className?: string }> = ({
	className = ''
}) => {
	return (
		<svg
			className={className}
			width='14'
			height='17'
			viewBox='0 0 14 17'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M7.25 9.25C8.49264 9.25 9.5 8.24264 9.5 7C9.5 5.75736 8.49264 4.75 7.25 4.75C6.00736 4.75 5 5.75736 5 7C5 8.24264 6.00736 9.25 7.25 9.25Z'
				stroke='#737780'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			<path
				d='M7.25 16C10.25 13 13.25 10.3137 13.25 7C13.25 3.68629 10.5637 1 7.25 1C3.93629 1 1.25 3.68629 1.25 7C1.25 10.3137 4.25 13 7.25 16Z'
				stroke='#737780'
				strokeWidth='1.5'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};
