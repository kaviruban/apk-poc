import React from 'react';

export const XstoreReorderIcon: React.FC<{ className?: string }> = ({
	className = '',
}) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='22'
			height='22'
			viewBox='0 0 22 22'
			fill='none'
			className={className}
		>
			<path
				d='M10.9999 18.7917C15.3031 18.7917 18.7916 15.3032 18.7916 11C18.7916 8.40993 17.5278 6.11503 15.5833 4.69829M11.9166 20.5333L10.0833 18.7L11.9166 16.8667M10.9999 3.20834C6.6967 3.20834 3.20825 6.69679 3.20825 11C3.20825 13.5901 4.47203 15.885 6.41659 17.3017M10.0833 5.13334L11.9166 3.30001L10.0833 1.46667'
				stroke='#4F39F6'
				stroke-width='1.8'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
		</svg>
	);
};
