import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
	FaCheck,
	FaArrowLeft,
	FaQuestion,
	FaImages,
	FaCalendarAlt,
} from "react-icons/fa"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import { toast } from "react-toastify"
import result1 from "../assets/images/results-1.jpg"
import result2 from "../assets/images/results-2.jpg"
import result3 from "../assets/images/results-3.jpg"

export default function SubscriptionDetailPage() {
	const { id } = useParams()
	const navigate = useNavigate()
	const [subscription, setSubscription] = useState(null)
	const [loading, setLoading] = useState(true)
	const [expandedFAQ, setExpandedFAQ] = useState(null)

	useEffect(() => {
		setTimeout(() => {
			setSubscription({
				id: parseInt(id),
				name: "Премиум абонемент",
				price: "4 990 ₽",
				duration: 30,
				description: "Максимальные возможности для активных пользователей",
				longDescription: `Премиум абонемент дает вам полный доступ ко всем услугам нашего wellness центра. Вы получаете неограниченный доступ к групповым тренировкам, личным консультациям с тренерами, а также эксклюзивный доступ к мобильному приложению с видео-тренировками и программами питания.`,
				features: [
					"16 посещений в месяц",
					"Все групповые тренировки",
					"Личный тренер - 2 сессии",
					"Доступ к приложению",
					"Приоритет при бронировании",
					"Скидка 20% на доп. услуги",
					"Питание в кафе",
					"Парковка включена",
				],
				benefits: [
					"Улучшение здоровья на 40% за первый месяц",
					"Потеря веса в среднем 3-5 кг в месяц",
					"Увеличение выносливости на 50%",
					"Лучший сон и энергия",
				],
				results: [
					{
						title: "Потеря веса",
						desc: "До 5 кг за месяц",
						image: result1,
					},
					{
						title: "Мышечная масса",
						desc: "Прирост на 2-3 кг",
						image: result2,
					},
					{
						title: "Выносливость",
						desc: "Улучшение на 50%",
						image: result3,
					},
				],
				howItWorks: [
					{
						step: 1,
						title: "Регистрация",
						desc: "Создайте аккаунт за 2 минуты",
					},
					{
						step: 2,
						title: "Оплата",
						desc: "Выберите удобный способ оплаты",
					},
					{
						step: 3,
						title: "Активация",
						desc: "Абонемент активируется мгновенно",
					},
					{
						step: 4,
						title: "Использование",
						desc: "Начните заниматься прямо сегодня",
					},
				],
				faq: [
					{
						question: "Могу ли я отменить абонемент?",
						answer:
							"Да, вы можете отменить абонемент в любой момент без штрафов. Остаток средств будет возвращен в полном объеме.",
					},
					{
						question: "Можно ли заморозить абонемент?",
						answer:
							"Да, вы можете заморозить абонемент на срок от 1 до 3 месяцев. Сроки действия автоматически продлятся на период заморозки.",
					},
					{
						question: "Включены ли групповые тренировки?",
						answer:
							"Да, полный доступ ко всем групповым тренировкам. Расписание обновляется каждую неделю.",
					},
					{
						question: "Как забронировать тренировку?",
						answer:
							"Используйте мобильное приложение или веб-версию личного кабинета. Бронирование открывается за 7 дней до тренировки.",
					},
				],
			})
			setLoading(false)
		}, 500)
	}, [id])

	if (loading) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-gray-50'>
				<div className='text-center'>
					<div className='inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
					<p className='mt-4 text-gray-600'>Загрузка...</p>
				</div>
			</div>
		)
	}

	const sliderSettings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
		autoplay: true,
		autoplaySpeed: 4000,
		responsive: [
			{
				breakpoint: 768,
				settings: { slidesToShow: 1, arrows: false },
			},
		],
	}

	return (
		<div className='bg-white'>
			<div className='max-w-7xl mx-auto px-4 py-6'>
				<motion.button
					onClick={() => navigate("/subscriptions")}
					className='flex items-center gap-2 text-blue-600 hover:text-blue-800 font-semibold transition'
					whileHover={{ x: -5 }}>
					<FaArrowLeft /> Вернуться к абонементам
				</motion.button>
			</div>

			<motion.section
				className='bg-gradient-to-r from-emerald-600 to-green-600 text-white py-20 lg:py-28'
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}>
				<div className='max-w-7xl mx-auto px-4'>
					<motion.h1
						className='text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight'
						initial={{ y: 30 }}
						animate={{ y: 0 }}
						transition={{ delay: 0.2 }}>
						{subscription.name}
					</motion.h1>
					<p className='text-xl md:text-2xl text-emerald-100 mb-8 lg:mb-12 max-w-3xl leading-relaxed'>
						{subscription.description}
					</p>
					<div className='flex flex-col sm:flex-row flex-wrap gap-6 items-center justify-center lg:justify-start'>
						<div className='text-center lg:text-left'>
							<p className='text-emerald-200 text-lg'>Стоимость</p>
							<p className='text-5xl lg:text-6xl font-black'>
								{subscription.price}
							</p>
						</div>
						<div className='text-center lg:text-left'>
							<p className='text-emerald-200 text-lg'>Действует</p>
							<p className='text-3xl lg:text-4xl font-bold'>
								{subscription.duration} дней
							</p>
						</div>
						<motion.button
							onClick={() => {
								navigate(`/checkout`, { state: { subscription } })
								toast.success("Переходим к оплате")
							}}
							className='bg-white text-emerald-600 px-10 py-5 rounded-3xl font-black text-xl shadow-2xl hover:shadow-3xl hover:bg-emerald-50 transition-all duration-300 ml-auto sm:ml-0 flex items-center gap-3'
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.98 }}>
							Купить сейчас <FaCalendarAlt />
						</motion.button>
					</div>
				</div>
			</motion.section>

			<div className='max-w-7xl mx-auto px-4 py-16'>
				<motion.section
					className='mb-16'
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}>
					<h2 className='text-3xl font-bold text-gray-800 mb-8'>
						Что входит в абонемент
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						{subscription.features.map((feature, idx) => (
							<motion.div
								key={idx}
								className='flex items-center gap-3 p-4 bg-blue-50 rounded-lg'
								initial={{ opacity: 0, x: -20 }}
								whileInView={{ opacity: 1, x: 0 }}
								transition={{ delay: idx * 0.05 }}
								viewport={{ once: true }}>
								<FaCheck className='text-green-500 flex-shrink-0 text-lg' />
								<span className='text-gray-800 font-semibold'>{feature}</span>
							</motion.div>
						))}
					</div>
				</motion.section>

				<motion.section
					className='mb-16'
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}>
					<h2 className='text-3xl font-bold text-gray-800 mb-8 flex items-center gap-2'>
						<FaImages /> Примеры результатов
					</h2>
					<Slider {...sliderSettings}>
						{subscription.results.map((result, idx) => (
							<div
								key={idx}
								className='px-4'>
								<motion.div
									className='bg-white rounded-xl overflow-hidden shadow-lg'
									whileHover={{ y: -10 }}>
									<img
										src={result.image}
										alt={result.title}
										className='w-full h-80 object-cover'
									/>
									<div className='p-6 text-center'>
										<h3 className='text-2xl font-bold text-gray-800 mb-2'>
											{result.title}
										</h3>
										<p className='text-gray-600'>{result.desc}</p>
									</div>
								</motion.div>
							</div>
						))}
					</Slider>
				</motion.section>

				<motion.section
					className='mb-16 bg-gray-50 rounded-2xl p-8'
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}>
					<h2 className='text-3xl font-bold text-gray-800 mb-8 text-center'>
						Как это работает
					</h2>
					<div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
						{subscription.howItWorks.map((step, idx) => (
							<motion.div
								key={idx}
								className='relative'
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ delay: idx * 0.1 }}
								viewport={{ once: true }}>
								{idx < subscription.howItWorks.length - 1 && (
									<div className='hidden md:block absolute -right-3 top-1/2 transform -translate-y-1/2 text-3xl text-blue-300'>
										→
									</div>
								)}
								<div className='bg-white rounded-xl p-6 shadow-md'>
									<div className='w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-4 mx-auto'>
										{step.step}
									</div>
									<h3 className='font-bold text-lg text-gray-800 text-center mb-2'>
										{step.title}
									</h3>
									<p className='text-gray-600 text-sm text-center'>
										{step.desc}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</motion.section>

				<motion.section
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}>
					<h2 className='text-3xl font-bold text-gray-800 mb-8 flex items-center gap-2'>
						<FaQuestion /> Часто задаваемые вопросы
					</h2>
					<div className='space-y-4'>
						{subscription.faq.map((item, idx) => (
							<motion.div
								key={idx}
								className='border border-gray-200 rounded-lg overflow-hidden'
								whileHover={{ boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}>
								<button
									onClick={() =>
										setExpandedFAQ(expandedFAQ === idx ? null : idx)
									}
									className='w-full px-6 py-4 bg-gray-50 hover:bg-blue-50 transition flex justify-between items-center font-semibold text-gray-800'>
									{item.question}
									<span
										className={`transition-transform ${
											expandedFAQ === idx ? "rotate-180" : ""
										}`}>
										▼
									</span>
								</button>
								{expandedFAQ === idx && (
									<motion.div
										className='px-6 py-4 bg-white border-t border-gray-200 text-gray-700'
										initial={{ opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}>
										{item.answer}
									</motion.div>
								)}
							</motion.div>
						))}
					</div>
				</motion.section>
			</div>

			<section className='bg-gradient-to-r from-emerald-600 to-green-600 text-white py-20 mt-24'>
				<div className='max-w-4xl mx-auto px-4 text-center'>
					<motion.h2
						className='text-4xl lg:text-5xl font-black mb-6'
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}>
						Готовы начать?
					</motion.h2>
					<p className='text-xl lg:text-2xl text-emerald-100 mb-12 max-w-2xl mx-auto leading-relaxed'>
						Не откладывайте ваше здоровье на потом. Начните прямо сейчас!
					</p>
					<motion.button
						onClick={() => navigate(`/checkout`, { state: { subscription } })}
						className='bg-white text-emerald-600 px-12 py-6 rounded-3xl font-black text-2xl shadow-2xl hover:shadow-3xl hover:bg-emerald-50 transition-all duration-300 flex items-center gap-3 mx-auto'
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.98 }}>
						Купить абонемент <FaCalendarAlt />
					</motion.button>
				</div>
			</section>
		</div>
	)
}
