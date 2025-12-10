import { motion } from "framer-motion"
import { FaCalendar, FaCheck, FaArrowRight } from "react-icons/fa"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import useUserStore from "../../store/userStore"

export default function ActiveSubscriptions({ subscriptions }) {
	const navigate = useNavigate()
	const { user } = useUserStore()

	const handleBookClick = subscription => {
		if (!user) {
			toast.info("🔐 Войдите для бронирования")
			navigate("/login")
			return
		}

		localStorage.setItem(
			"selectedSubscriptionForBooking",
			JSON.stringify(subscription)
		)
		toast.success(`📅 Открываем слоты для "${subscription.name}"`)
		navigate(`/purchase`)
	}

	const getProgressPercent = (remaining, total) =>
		Math.min((remaining / total) * 100, 100)

	return (
		<motion.div
			className='bg-white rounded-xl shadow-md p-6'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}>
			<h2 className='text-2xl font-bold text-gray-800 mb-6'>
				Активные абонементы:
			</h2>

			<div className='space-y-6'>
				{subscriptions.map(sub => {
					const remaining = sub.visitesRemaining || sub.remainingVisits || 0
					const total = sub.totalVisites || sub.totalVisits || 1

					return (
						<motion.div
							key={sub.id}
							className='border border-gray-200 rounded-xl p-6 hover:shadow-xl hover:border-blue-300 transition-all duration-300 group'
							whileHover={{ y: -4 }}>
							<div className='flex justify-between items-start mb-6'>
								<div>
									<h3 className='text-xl font-bold text-gray-900 group-hover:text-blue-600 transition'>
										{sub.name}
									</h3>
									<div className='flex items-center gap-2 text-gray-600 text-sm mt-1'>
										<FaCalendar />
										Действует до:{" "}
										{sub.expiresAt?.toLocaleDateString("ru-RU") || "Неизвестно"}
									</div>
								</div>
								<span
									className={`px-3 py-1 rounded-full text-sm font-bold ${
										remaining > total * 0.3
											? "bg-emerald-100 text-emerald-800"
											: "bg-orange-100 text-orange-800"
									}`}>
									{remaining > 0 ? `Активен` : `Закончен`}
								</span>
							</div>

							<div className='mb-6'>
								<div className='flex justify-between items-center mb-3'>
									<span className='text-sm text-gray-600'>
										Посещений осталось:
									</span>
									<span className='font-bold text-gray-900 text-lg'>
										{remaining} из {total}
									</span>
								</div>
								<div className='w-full bg-gray-200 rounded-full h-3 relative overflow-hidden'>
									<motion.div
										className={`h-3 rounded-full shadow-md transition-all duration-700 ${
											remaining > total * 0.3
												? "bg-gradient-to-r from-emerald-500 to-green-600"
												: "bg-gradient-to-r from-orange-400 to-red-500"
										}`}
										initial={{ width: 0 }}
										animate={{
											width: `${getProgressPercent(remaining, total)}%`,
										}}
										transition={{ duration: 1 }}
									/>
									<div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer' />
								</div>
							</div>

							<div className='flex flex-col sm:flex-row gap-3 pt-2'>
								<motion.button
									onClick={() => handleBookClick(sub)}
									disabled={remaining === 0}
									className={`flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-6 rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 ${
										remaining === 0
											? "opacity-50 cursor-not-allowed from-gray-400 to-gray-500 hover:shadow-none"
											: "hover:from-blue-700 hover:to-indigo-700 hover:-translate-y-0.5"
									}`}
									whileHover={remaining > 0 ? { scale: 1.05 } : {}}
									whileTap={remaining > 0 ? { scale: 0.98 } : {}}>
									{remaining > 0 ? (
										<>
											Забронировать
											<FaCalendar className='text-sm' />
										</>
									) : (
										`Посещений нет`
									)}
								</motion.button>

								<motion.div className='flex-1'>
									<Link
										to={`/subscription/${sub.id}`}
										className='block w-full bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-3 px-6 rounded-xl font-semibold text-center shadow-md hover:shadow-lg hover:from-gray-200 hover:to-gray-300 hover:-translate-y-0.5 transition-all duration-300 border border-gray-200 flex items-center justify-center gap-2'
										whileHover={{ scale: 1.02 }}>
										Подробнее
										<FaArrowRight className='text-sm' />
									</Link>
								</motion.div>
							</div>
						</motion.div>
					)
				})}
			</div>
		</motion.div>
	)
}
