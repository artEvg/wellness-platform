import { motion } from "framer-motion"
import {
	FaCheckCircle,
	FaCalendar,
	FaUser,
	FaEnvelope,
	FaDownload,
} from "react-icons/fa"
import { Link } from "react-router-dom"

export default function ConfirmationScreen({ purchase }) {
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: {
				staggerChildren: 0.1,
			},
		},
	}

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: { opacity: 1, y: 0 },
	}

	return (
		<motion.div
			className='min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12'
			initial='hidden'
			animate='visible'
			variants={itemVariants}>
			<div className='max-w-2xl mx-auto px-4'>
				<motion.div
					className='text-center mb-8'
					variants={itemVariants}>
					<motion.div
						className='text-7xl text-green-500 mb-4 flex justify-center'
						animate={{ scale: [0.8, 1.1, 1] }}
						transition={{ duration: 0.6 }}>
						<FaCheckCircle />
					</motion.div>
					<h1 className='text-4xl font-bold text-gray-800 mb-2'>
						Спасибо за покупку!
					</h1>
					<p className='text-gray-600 text-lg'>
						Ваш абонемент успешно активирован
					</p>
				</motion.div>

				<motion.div
					className='bg-white rounded-2xl shadow-lg p-8 mb-8'
					variants={itemVariants}>
					<h2 className='text-2xl font-bold text-gray-800 mb-6'>
						Детали заказа
					</h2>

					<div className='space-y-6'>
						<motion.div
							className='bg-blue-50 rounded-lg p-4 border-l-4 border-blue-600'
							variants={itemVariants}>
							<p className='text-gray-600 text-sm mb-1'>Номер заказа</p>
							<p className='text-2xl font-bold text-gray-800'>
								#{purchase?.orderId || "2025-001234"}
							</p>
						</motion.div>

						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							<motion.div variants={itemVariants}>
								<p className='text-gray-600 text-sm mb-2 flex items-center gap-2'>
									<FaUser /> Абонемент
								</p>
								<p className='text-xl font-bold text-gray-800'>
									{purchase?.subscriptionName || "Премиум"}
								</p>
							</motion.div>

							<motion.div variants={itemVariants}>
								<p className='text-gray-600 text-sm mb-2 flex items-center gap-2'>
									<FaCalendar /> Период действия
								</p>
								<p className='text-xl font-bold text-gray-800'>30 дней</p>
							</motion.div>

							<motion.div variants={itemVariants}>
								<p className='text-gray-600 text-sm mb-2 flex items-center gap-2'>
									<FaUser /> Имя
								</p>
								<p className='text-xl font-bold text-gray-800'>
									{purchase?.firstName || "Иван"}{" "}
									{purchase?.lastName || "Иванов"}
								</p>
							</motion.div>

							<motion.div variants={itemVariants}>
								<p className='text-gray-600 text-sm mb-2 flex items-center gap-2'>
									<FaEnvelope /> Email
								</p>
								<p className='text-xl font-bold text-gray-800'>
									{purchase?.email || "ivan@example.com"}
								</p>
							</motion.div>
						</div>

						<motion.div
							className='bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6 
                       text-center mt-6'
							variants={itemVariants}>
							<p className='text-blue-100 mb-2'>Общая сумма</p>
							<p className='text-4xl font-bold'>
								{purchase?.amount || "4 990"} ₽
							</p>
						</motion.div>
					</div>
				</motion.div>

				<motion.div
					className='bg-white rounded-2xl shadow-lg p-8 mb-8'
					variants={itemVariants}>
					<h2 className='text-2xl font-bold text-gray-800 mb-6'>Что дальше?</h2>
					<div className='space-y-4'>
						{[
							{
								num: 1,
								title: "Скачайте приложение",
								desc: "Установите мобильное приложение для управления абонементом",
							},
							{
								num: 2,
								title: "Забронируйте сеанс",
								desc: "Выберите удобное время и запишитесь на тренировку",
							},
							{
								num: 3,
								title: "Наслаждайтесь",
								desc: "Приходите на тренировку и начните свою трансформацию",
							},
						].map(step => (
							<motion.div
								key={step.num}
								className='flex gap-4 pb-4 last:pb-0'
								variants={itemVariants}>
								<div className='flex-shrink-0'>
									<div
										className='flex items-center justify-center h-10 w-10 rounded-lg 
                              bg-blue-600 text-white font-bold'>
										{step.num}
									</div>
								</div>
								<div>
									<h3 className='font-bold text-gray-800'>{step.title}</h3>
									<p className='text-gray-600'>{step.desc}</p>
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>

				<motion.div
					className='flex flex-col sm:flex-row gap-4'
					variants={itemVariants}>
					<Link
						to='/dashboard'
						className='flex-1 bg-blue-600 text-white py-4 rounded-lg 
                     hover:bg-blue-700 transition font-bold text-center'>
						Перейти в личный кабинет
					</Link>
					<button
						className='flex-1 bg-gray-100 text-gray-700 py-4 rounded-lg 
                     hover:bg-gray-200 transition font-bold flex items-center justify-center gap-2'>
						<FaDownload /> Скачать квитанцию
					</button>
				</motion.div>

				<motion.p
					className='text-center text-gray-600 mt-8'
					variants={itemVariants}>
					Нужна помощь?{" "}
					<a
						href='mailto:support@wellness.com'
						className='text-blue-600 hover:text-blue-800 font-semibold'>
						Свяжитесь с поддержкой
					</a>
				</motion.p>
			</div>
		</motion.div>
	)
}
