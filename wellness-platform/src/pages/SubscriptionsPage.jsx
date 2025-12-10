import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import SubscriptionCards from "../components/subscriptions/SubscriptionCards"

export default function SubscriptionsPage() {
	const [subscriptions, setSubscriptions] = useState([])
	const [loading, setLoading] = useState(true)
	const [filter, setFilter] = useState("all")

	useEffect(() => {
		setTimeout(() => {
			setSubscriptions([
				{
					id: 1,
					name: "Стартовый",
					price: "990 ₽",
					duration: 30,
					description: "Для новичков",
					features: ["4 посещения", "Групповые тренировки", "Доступ к залу"],
					popular: false,
				},
				{
					id: 2,
					name: "Базовый",
					price: "1 990 ₽",
					duration: 30,
					description: "Стандартный пакет",
					features: ["8 посещений", "Все тренировки", "Консультация"],
					popular: false,
				},
				{
					id: 3,
					name: "Премиум",
					price: "4 990 ₽",
					duration: 30,
					description: "Максимальная ценность",
					features: ["16 посещений", "Личный тренер", "Приложение"],
					popular: true,
				},
				{
					id: 4,
					name: "Люкс",
					price: "7 990 ₽",
					duration: 30,
					description: "Премиум сервис",
					features: ["24 посещения", "VIP зона", "SPA", "Питание"],
					popular: false,
				},
				{
					id: 5,
					name: "Элит",
					price: "12 990 ₽",
					duration: 30,
					description: "Высший уровень",
					features: ["Безлимит", "Персональная программа", "Все услуги"],
					popular: false,
				},
				{
					id: 6,
					name: "Корпоративный",
					price: "По запросу",
					duration: 30,
					description: "Для команд",
					features: ["Групповые скидки", "Аналитика", "Поддержка"],
					popular: false,
				},
			])
			setLoading(false)
		}, 800)
	}, [])

	const filtered =
		filter === "all"
			? subscriptions
			: subscriptions.filter(sub => {
					if (filter === "budget")
						return sub.price.includes("990") || sub.price.includes("1")
					if (filter === "premium")
						return sub.price.includes("4") || sub.price.includes("7")
					return true
			  })

	return (
		<div className='min-h-screen bg-gray-50 py-12'>
			<div className='max-w-7xl mx-auto px-4'>
				<motion.div
					className='text-center mb-12'
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}>
					<h1 className='text-4xl font-bold text-gray-800 mb-4'>
						Абонементы и Wellness-пакеты
					</h1>
					<p className='text-gray-600 text-lg max-w-2xl mx-auto'>
						Выберите идеальный план для своих целей и начните заниматься уже
						сегодня
					</p>
				</motion.div>

				<div className='flex justify-center gap-4 mb-12 flex-wrap'>
					{[
						{ value: "all", label: "Все" },
						{ value: "budget", label: "Экономные" },
						{ value: "premium", label: "Премиум" },
					].map(f => (
						<motion.button
							key={f.value}
							onClick={() => setFilter(f.value)}
							className={`px-6 py-2 rounded-lg font-semibold transition ${
								filter === f.value
									? "bg-blue-600 text-white"
									: "bg-white text-gray-700 border border-gray-300 hover:border-blue-600"
							}`}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}>
							{f.label}
						</motion.button>
					))}
				</div>

				<SubscriptionCards
					subscriptions={filtered}
					loading={loading}
				/>
			</div>
		</div>
	)
}
