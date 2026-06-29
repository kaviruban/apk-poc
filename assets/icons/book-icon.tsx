import React from 'react';

interface BookIconProps {
	className: string;
	fillColor: string;
}

export const BookIcon: React.FC<BookIconProps> = ({
	className = '',
	fillColor = '',
}) => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='20'
			height='20'
			viewBox='0 0 20 20'
			fill='none'
			className={className}
		>
			<path
				d='M3.33398 15.8333V5.16667C3.33398 4.23325 3.33398 3.76653 3.51564 3.41002C3.67543 3.09641 3.93039 2.84144 4.244 2.68166C4.60052 2.5 5.06723 2.5 6.00065 2.5H14.0007C14.9341 2.5 15.4008 2.5 15.7573 2.68166C16.0709 2.84144 16.3259 3.09641 16.4857 3.41002C16.6673 3.76653 16.6673 4.23325 16.6673 5.16667V14.1667H5.00065C4.08018 14.1667 3.33398 14.9128 3.33398 15.8333ZM3.33398 15.8333C3.33398 16.7538 4.08018 17.5 5.00065 17.5H16.6673M7.50065 5.83333H12.5007M7.50065 9.16667H12.5007M15.834 14.1667V17.5'
				stroke='#333740'
				strokeWidth='1.4'
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
		</svg>
	);
};
