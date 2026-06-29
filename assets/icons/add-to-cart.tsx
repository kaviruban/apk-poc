import React from 'react';

export const AddToCartIcon: React.FC<{ className: string }> = ({
	className = '',
}) => {
	return (
		<svg
			className={className}
			xmlns='http://www.w3.org/2000/svg'
			viewBox='0 0 596 612'
			fill='currentColor'
		>
			<path
				d='M0 165h122l62 300h280l56-150H200'
				stroke='currentColor'
				strokeWidth='40'
				fill='none'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>

			<circle
				cx='210'
				cy='555'
				r='35'
				stroke='currentColor'
				strokeWidth='30'
				fill='none'
			/>
			<circle
				cx='390'
				cy='555'
				r='35'
				stroke='currentColor'
				strokeWidth='30'
				fill='none'
			/>

			<circle
				cx='460'
				cy='145'
				r='115'
				stroke='currentColor'
				strokeWidth='50'
				fill='none'
			/>

			<line
				x1='395'
				y1='145'
				x2='525'
				y2='145'
				stroke='currentColor'
				strokeWidth='45'
				strokeLinecap='round'
			/>

			<line
				x1='460'
				y1='80'
				x2='460'
				y2='210'
				stroke='currentColor'
				strokeWidth='45'
				strokeLinecap='round'
			/>
		</svg>
	);
};
