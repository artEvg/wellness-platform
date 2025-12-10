export default function NotificationBadge({ count }) {
	return (
		<div
			className='absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold 
                    rounded-full w-5 h-5 flex items-center justify-center animate-pulse-glow'>
			{count > 9 ? "9+" : count}
		</div>
	)
}
