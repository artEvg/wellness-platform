import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaClock, FaCalendar, FaBell, FaCoins } from "react-icons/fa"
import ActiveSubscriptions from "../components/dashboard/ActiveSubscriptions"
import BookingSection from "../components/dashboard/BookingSection"
import NotificationCenter from "../components/dashboard/NotificationCenter"

export default function DashboardPage() {
	const [userSubscriptions, setUserSubscriptions] = useState([])
	const [notifications, setNotifications] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		setTimeout(() => {
			setUserSubscriptions([
				{
					id: 1,
					name: "Премиум",
					expiresAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
					visitesRemaining: 7,
					totalVisites: 16,
					purchasedAt: new Date(),
				},
				{
					id: 2,
					name: "SPA Пакет",
					expiresAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
					visitesRemaining: 3,
					totalVisites: 8,
					purchasedAt: new Date(),
				},
			])

			setNotifications([
				{
					id: 1,
					type: "reminder",
					title: "Скоро закончится абонемент",
					message: "Ваш премиум абонемент истекает через 15 дней",
					read: false,
					createdAt: new Date(),
				},
				{
					id: 2,
					type: "booking",
					title: "Вас ждет визит завтра",
					message: "Массаж в 14:00 у мастера Марии",
					read: false,
					createdAt: new Date(Date.now() - 3600000),
				},
				{
					id: 3,
					type: "recommendation",
					title: "У вас осталось 7 посещений",
					message: "Рекомендуем ускорить использование абонемента",
					read: true,
					createdAt: new Date(Date.now() - 86400000),
				},
			])

			setLoading(false)
		}, 1000)
	}, [])

	if (loading) {
		return (
			<div className='min-h-screen bg-gray-50 flex items-center justify-center'>
				<div className='text-center'>
					<div
						className='inline-block animate-spin rounded-full h-12 w-12 
                        border-b-2 border-blue-600'></div>
					<p className='mt-4 text-gray-600'>Загрузка...</p>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-gray-50 py-12'>
			<div className='max-w-7xl mx-auto px-4'>
				<motion.h1
					className='text-4xl font-bold text-gray-800 mb-2'
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}>
					Мой личный кабинет
				</motion.h1>
				<p className='text-gray-600 mb-8'>
					Управляйте своими абонементами и бронированиями
				</p>

				<div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-12'>
					{[
						{
							icon: <FaCoins />,
							label: "Активных абонементов",
							value: userSubscriptions.length,
						},
						{
							icon: <FaClock />,
							label: "Осталось дней",
							value: "15",
						},
						{
							icon: <FaCalendar />,
							label: "Бронирований",
							value: "3",
						},
						{
							icon: <FaBell />,
							label: "Новых уведомлений",
							value: notifications.filter(n => !n.read).length,
						},
					].map((stat, idx) => (
						<motion.div
							key={idx}
							className='bg-white rounded-lg shadow p-6'
							whileHover={{ y: -5 }}>
							<div className='text-3xl text-blue-600 mb-2'>{stat.icon}</div>
							<p className='text-gray-600 text-sm mb-1'>{stat.label}</p>
							<p className='text-3xl font-bold text-gray-800'>{stat.value}</p>
						</motion.div>
					))}
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
					<div className='lg:col-span-2 space-y-8'>
						<ActiveSubscriptions subscriptions={userSubscriptions} />
						<BookingSection />
					</div>

					<div>
						<NotificationCenter notifications={notifications} />
					</div>
				</div>
			</div>
		</div>
	)
}
