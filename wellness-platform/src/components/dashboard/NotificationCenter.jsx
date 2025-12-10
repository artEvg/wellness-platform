import { motion } from "framer-motion"
import { FaBell, FaCheck, FaTimes } from "react-icons/fa"
import useUserStore from "../../store/userStore"

export default function NotificationCenter({ notifications }) {
	const { markNotificationAsRead } = useUserStore()

	const getNotificationColor = type => {
		switch (type) {
			case "reminder":
				return "bg-yellow-50 border-yellow-200"
			case "booking":
				return "bg-blue-50 border-blue-200"
			case "recommendation":
				return "bg-green-50 border-green-200"
			default:
				return "bg-gray-50 border-gray-200"
		}
	}

	return (
		<motion.div
			className='bg-white rounded-xl shadow-md p-6 sticky top-20'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.2 }}>
			<div className='flex items-center justify-between mb-6'>
				<h2 className='text-2xl font-bold text-gray-800 flex items-center gap-2'>
					<FaBell /> Уведомления
				</h2>
				<span
					className='bg-red-500 text-white text-xs font-bold rounded-full 
                       w-6 h-6 flex items-center justify-center'>
					{notifications.filter(n => !n.read).length}
				</span>
			</div>

			{notifications.length === 0 ? (
				<p className='text-gray-500 text-center py-8'>Нет уведомлений</p>
			) : (
				<div className='space-y-3 max-h-96 overflow-y-auto'>
					{notifications.map(notif => (
						<motion.div
							key={notif.id}
							className={`rounded-lg p-4 border-l-4 ${getNotificationColor(
								notif.type
							)} 
                         ${!notif.read ? "border-l-blue-600" : "opacity-60"}`}
							whileHover={{ x: 5 }}>
							<div className='flex justify-between items-start mb-2'>
								<h3 className='font-bold text-gray-800 text-sm'>
									{notif.title}
								</h3>
								{!notif.read && (
									<button
										onClick={() => markNotificationAsRead(notif.id)}
										className='text-blue-600 hover:text-blue-800'>
										<FaCheck size={14} />
									</button>
								)}
							</div>
							<p className='text-gray-600 text-xs'>{notif.message}</p>
						</motion.div>
					))}
				</div>
			)}
		</motion.div>
	)
}
