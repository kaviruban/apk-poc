import React from 'react';

export const GuestProfileImage: React.FC<{ className?: string }> = ({
	className = '',
}) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='80'
			height='80'
			viewBox='0 0 80 80'
			fill='none'
		>
			<path
				d='M40 51.8438C51.7929 51.8438 61.4262 61.0844 62.0576 72.7197C55.8945 77.2928 48.2639 80 40 80C31.7358 80 24.1046 77.293 17.9414 72.7197C18.5728 61.0844 28.2071 51.8438 40 51.8438Z'
				fill='#C8A989'
				fillOpacity='0.5'
			/>
			<circle cx='40' cy='36.0391' r='11.001' fill='#C8A989' fillOpacity='0.5' />
			<circle cx='40' cy='40' r='38.842' stroke='#AD7E4F' strokeWidth='2.31601' />
		</svg>
	);
};
