import React from 'react';

export const XstoreHeartIcon: React.FC<{
	className: string;
	active?: boolean;
}> = ({ className = '', active = false }) => {
	return active ? (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='28'
			height='24'
			viewBox='0 0 28 24'
			fill='none'
			className={className}
		>
			<g clip-path='url(#clip0_841_7057)'>
				<path
					fill-rule='evenodd'
					clip-rule='evenodd'
					d='M13.991 2.84775C11.3251 -0.2688 6.87974 -1.10714 3.53967 1.74668C0.199607 4.60051 -0.270628 9.37197 2.35235 12.7472C4.53317 15.5535 11.1331 21.4721 13.2962 23.3878C13.5382 23.6021 13.6592 23.7093 13.8004 23.7514C13.9236 23.7881 14.0583 23.7881 14.1815 23.7514C14.3227 23.7093 14.4437 23.6021 14.6857 23.3878C16.8488 21.4721 23.4487 15.5535 25.6296 12.7472C28.2525 9.37197 27.8397 4.57049 24.4422 1.74668C21.0447 -1.07712 16.6568 -0.2688 13.991 2.84775Z'
					fill='url(#paint0_linear_841_7057)'
				/>
			</g>
			<defs>
				<linearGradient
					id='paint0_linear_841_7057'
					x1='14.0001'
					y1='0'
					x2='14.0001'
					y2='23.7789'
					gradientUnits='userSpaceOnUse'
				>
					<stop stop-color='#4F39F6' />
					<stop offset='1' stop-color='#8071F7' />
				</linearGradient>
				<clipPath id='clip0_841_7057'>
					<rect width='28' height='24' fill='white' />
				</clipPath>
			</defs>
		</svg>
	) : (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='26'
			height='23'
			viewBox='0 0 26 23'
			fill='none'
			className={className}
		>
			<path
				fill-rule='evenodd'
				clip-rule='evenodd'
				d='M12.9919 3.14925C10.6594 0.422271 6.76962 -0.31128 3.84706 2.18582C0.924503 4.68292 0.513048 8.85794 2.80815 11.8113C4.71637 14.2668 10.4913 19.4456 12.384 21.1218C12.5958 21.3093 12.7017 21.4031 12.8252 21.4399C12.933 21.4721 13.0509 21.4721 13.1587 21.4399C13.2822 21.4031 13.3881 21.3093 13.5998 21.1218C15.4925 19.4456 21.2675 14.2668 23.1757 11.8113C25.4708 8.85794 25.1096 4.65665 22.1368 2.18582C19.164 -0.285013 15.3245 0.422271 12.9919 3.14925Z'
				stroke='#5F5F5F'
				stroke-width='1.3125'
				stroke-linecap='round'
				stroke-linejoin='round'
			/>
		</svg>
	);
};
