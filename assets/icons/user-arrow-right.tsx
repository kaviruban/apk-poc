import React from 'react';

export const UserArrowRightIcon: React.FC<{ className?: string }> = ({
	className = ''
}) => {
	return (
		<svg
			className={className}
			width='24'
			height='25'
			viewBox='0 0 24 25'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M19 21.6562L22 18.6562M22 18.6562L19 15.6562M22 18.6562H16M12 16.1562H7.5C6.10444 16.1562 5.40665 16.1563 4.83886 16.3285C3.56045 16.7163 2.56004 17.7167 2.17224 18.9951C2 19.5629 2 20.2607 2 21.6562M14.5 8.15625C14.5 10.6415 12.4853 12.6562 10 12.6562C7.51472 12.6562 5.5 10.6415 5.5 8.15625C5.5 5.67097 7.51472 3.65625 10 3.65625C12.4853 3.65625 14.5 5.67097 14.5 8.15625Z'
				stroke='#333740'
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};
