import { useState } from "react"
import { motion } from "framer-motion"
import { FaUser, FaClock, FaMapPin, FaCalendar } from "react-icons/fa"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function BookingSection() {
	const [bookings, setBookings] = useState([
		{
			id: 1,
			service: "Массаж",
			master: "Мария Иванова",
			time: new Date(Date.now() + 86400000),
			location: "Зал 1",
		},
		{
			id: 2,
			service: "Йога",
			master: "Иван Петров",
			time: new Date(Date.now() + 172800000),
			location: "Студия 2",
		},
	])

	const navigate = useNavigate()

	const handleCancel = id => {
		setBookings(bookings.filter(b => b.id !== id))
		toast.success("Бронирование отменено")
	}

	return (
		<motion.div
			className='bg-white rounded-xl shadow-md p-6'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.1 }}>
			<h2 className='text-2xl font-bold text-gray-800 mb-6'>
				Мои бронирования
			</h2>

			{bookings.length === 0 ? (
				<p className='text-gray-500 text-center py-8'>
					У вас нет активных бронирований
				</p>
			) : (
				<div className='space-y-4'>
					{bookings.map(booking => (
						<motion.div
							key={booking.id}
							className='border border-blue-200 bg-blue-50 rounded-lg p-4'
							whileHover={{ scale: 1.02 }}>
							<div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4'>
								<div>
									<p className='text-gray-600 text-sm'>Услуга: </p>
									<p className='font-bold text-gray-800'>{booking.service}</p>
								</div>
								<div>
									<p className='text-gray-600 text-sm flex items-center gap-1'>
										<FaUser /> Мастер:
									</p>
									<p className='font-bold text-gray-800'>{booking.master}</p>
								</div>
								<div>
									<p className='text-gray-600 text-sm flex items-center gap-1'>
										<FaClock /> Время:
									</p>
									<p className='font-bold text-gray-800'>
										{booking.time.toLocaleString("ru-RU")}
									</p>
								</div>
							</div>
							<div className='flex justify-between items-center'>
								<p className='text-gray-600 text-sm flex items-center gap-1'>
									<FaMapPin /> {booking.location}
								</p>
								<button
									onClick={() => handleCancel(booking.id)}
									className='text-red-600 hover:text-red-800 font-semibold text-sm'>
									Отменить
								</button>
							</div>
						</motion.div>
					))}
				</div>
			)}

			<motion.button
				onClick={() => {
					toast.info("📅 Открываем календарь бронирования...")
					setTimeout(() => {
						toast.success("✅ Перенаправление на выбор слотов")
						navigate("/subscriptions")
					}, 1000)
				}}
				className='w-full mt-6 bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 px-6 rounded-2xl 
                   font-bold text-lg shadow-xl hover:shadow-2xl hover:from-emerald-600 hover:to-green-700 
                   transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1'
				whileHover={{ scale: 1.02 }}
				whileTap={{ scale: 0.98 }}>
				Забронировать новую услугу
				<FaCalendar className='text-lg' />
			</motion.button>
		</motion.div>
	)
}
