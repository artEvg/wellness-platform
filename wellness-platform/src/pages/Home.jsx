import { useState } from "react"
import { motion } from "framer-motion"
import { FaArrowRight, FaCheckCircle, FaPlay } from "react-icons/fa"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import SubscriptionCards from "../components/subscriptions/SubscriptionCards"
import hero1 from "../assets/images/wellness-slide-1.jpg"
import hero2 from "../assets/images/wellness-slide-2.jpg"
import hero3 from "../assets/videos/wellness-intro.mp4"
import heroBanner from "../assets/images/hero-banner.jpg"

export default function Home() {
	const [videoActive, setVideoActive] = useState(false)

	const subscriptions = [
		{
			id: 1,
			name: "Базовый",
			price: "1 990 ₽",
			duration: 30,
			description: "Идеально для начинающих",
			features: ["8 посещений", "Базовые тренировки", "Консультация тренера"],
			popular: false,
		},
		{
			id: 2,
			name: "Премиум",
			price: "4 990 ₽",
			duration: 30,
			description: "Для активных людей",
			features: [
				"16 посещений",
				"Все тренировки",
				"Личный тренер",
				"Приложение",
			],
			popular: true,
		},
		{
			id: 3,
			name: "VIP",
			price: "9 990 ₽",
			duration: 30,
			description: "Максимальные привилегии",
			features: ["Безлимит", "Персональные сессии", "SPA услуги", "Питание"],
			popular: false,
		},
	]

	const sliderSettings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 5000,
	}

	const sliderImages = [
		{
			url: hero1,
		},
		{
			url: hero2,
		},
		{
			url: hero3,
		},
	]

	return (
		<div className='w-full'>
			<section className='relative h-96 sm:h-[500px] overflow-hidden'>
				<img
					src={heroBanner}
					alt='Wellness трансформация'
					className='w-full h-full object-cover absolute inset-0'
				/>

				<div className='absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/30' />

				<motion.div
					className='relative h-full flex flex-col justify-center items-center text-center px-4 z-10'
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}>
					<h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-2xl'>
						Ваша трансформация начинается здесь
					</h1>
					<p className='text-lg sm:text-xl text-gray-100 mb-8 max-w-2xl drop-shadow-lg leading-relaxed'>
						Выберите идеальный абонемент и начните путь к здоровому образу жизни
					</p>
					<motion.a
						href='/subscriptions'
						className='bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-xl font-bold 
                 text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 
                 inline-flex items-center gap-2 shadow-2xl hover:shadow-3xl backdrop-blur-sm'
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}>
						Выбрать абонемент <FaArrowRight />
					</motion.a>
				</motion.div>
			</section>

			<section className='py-12 bg-white'>
				<div className='max-w-6xl mx-auto px-4'>
					<h2 className='text-3xl font-bold text-gray-800 text-center mb-8'>
						Галерея результатов
					</h2>
					<Slider {...sliderSettings}>
						{sliderImages.map((slide, idx) => (
							<div
								key={idx}
								className='relative h-96 rounded-2xl overflow-hidden'>
								{idx === 2 ? (
									<video
										src={slide.url}
										className='w-full h-full object-cover'
										muted
										playsInline
									/>
								) : (
									<img
										src={slide.url}
										alt='Результат'
										className='w-full h-full object-cover'
									/>
								)}

								<div className='absolute inset-0 bg-black/40 flex items-center justify-center z-10'>
									{idx === 2 && (
										<motion.button
											onClick={() => setVideoActive(true)}
											className='bg-white/95 backdrop-blur-md text-gray-900 p-6 rounded-full 
                          hover:bg-white hover:shadow-2xl hover:scale-110 transition-all duration-300
                          border-4 border-white/80 shadow-2xl flex items-center justify-center group'
											whileHover={{ scale: 1.1 }}
											whileTap={{ scale: 0.95 }}>
											<FaPlay className='text-4xl ml-2 group-hover:text-red-500 transition-colors' />
										</motion.button>
									)}
								</div>
							</div>
						))}
					</Slider>

					{videoActive && (
						<motion.div
							className='fixed inset-0 bg-black/95 z-[1000] flex items-center justify-center p-6'
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							onClick={() => setVideoActive(false)}>
							<motion.div
								className='relative max-w-5xl w-full max-h-[90vh] aspect-video mx-auto'
								onClick={e => e.stopPropagation()}
								initial={{ scale: 0.8, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								exit={{ scale: 0.8, opacity: 0 }}>
								<video
									src={hero3}
									controls
									autoPlay
									className='w-full h-full rounded-3xl shadow-2xl border-8 border-white/50'
								/>
								<motion.button
									className='absolute -top-4 -right-4 bg-red-600/90 hover:bg-red-700 text-white p-3 rounded-2xl shadow-2xl backdrop-blur-sm
                       border-2 border-white/50 text-xl font-bold'
									onClick={() => setVideoActive(false)}
									whileHover={{ scale: 1.1, rotate: 90 }}
									whileTap={{ scale: 0.95 }}>
									✕
								</motion.button>
							</motion.div>
						</motion.div>
					)}
				</div>
			</section>

			<section className='py-16 bg-gray-50'>
				<div className='max-w-6xl mx-auto px-4'>
					<h2 className='text-3xl font-bold text-gray-800 text-center mb-12'>
						Как это работает
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
						{[
							{ num: 1, title: "Выбор", desc: "Выберите подходящий абонемент" },
							{ num: 2, title: "Покупка", desc: "Оплатите удобным способом" },
							{
								num: 3,
								title: "Активация",
								desc: "Абонемент активируется мгновенно",
							},
							{
								num: 4,
								title: "Использование",
								desc: "Начните свою трансформацию",
							},
						].map(step => (
							<motion.div
								key={step.num}
								className='bg-white rounded-xl p-6 text-center shadow-md'
								whileHover={{ y: -5 }}>
								<div
									className='w-12 h-12 bg-blue-600 text-white rounded-full 
                              flex items-center justify-center mx-auto mb-4 text-xl font-bold'>
									{step.num}
								</div>
								<h3 className='font-bold text-lg text-gray-800 mb-2'>
									{step.title}
								</h3>
								<p className='text-gray-600 text-sm'>{step.desc}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			<section className='py-16 bg-white'>
				<div className='max-w-7xl mx-auto px-4'>
					<h2 className='text-3xl font-bold text-gray-800 text-center mb-12'>
						Наши абонементы
					</h2>
					<SubscriptionCards
						subscriptions={subscriptions}
						loading={false}
					/>
				</div>
			</section>

			<section className='py-16 bg-gradient-to-br from-blue-50 to-blue-100'>
				<div className='max-w-6xl mx-auto px-4'>
					<h2 className='text-3xl font-bold text-gray-800 text-center mb-12'>
						Преимущества платформы
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
						{[
							"Легкое управление абонементами",
							"Гибкое расписание бронирований",
							"Уведомления о сроках действия",
							"Персональные рекомендации",
							"Интеграция с календарем",
							"Мобильное приложение",
						].map((feature, idx) => (
							<motion.div
								key={idx}
								className='flex items-center gap-4'
								initial={{ opacity: 0, x: -20 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ delay: idx * 0.1 }}>
								<FaCheckCircle className='text-green-500 text-2xl flex-shrink-0' />
								<p className='text-gray-800 text-lg'>{feature}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>
		</div>
	)
}
