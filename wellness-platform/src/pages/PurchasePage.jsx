import { useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import PurchaseForm from "../components/purchase/PurchaseForm"
import ConfirmationScreen from "../components/purchase/ConfirmationScreen"
import { motion } from "framer-motion"
import { FaCheckCircle, FaCrown, FaCalendarAlt, FaCheck } from "react-icons/fa"

export default function PurchasePage() {
	const [searchParams] = useSearchParams()
	const navigate = useNavigate()
	const [purchaseComplete, setPurchaseComplete] = useState(false)
	const [purchaseData, setPurchaseData] = useState(null)

	const subscriptionId = searchParams.get("id")
	const subscription = {
		id: subscriptionId || 2,
		name: "Премиум абонемент",
		price: "4 990 ₽",
		duration: 30,
		visits: 16,
		features: [
			"Все групповые тренировки",
			"Личный тренер - 2 сессии",
			"Доступ к приложению",
			"Приоритет при бронировании",
			"Скидка 20% на доп. услуги",
		],
		popular: true,
	}

	const handleSuccess = formData => {
		const orderData = {
			orderId: `ORD-${Date.now().toString().slice(-6)}`,
			subscriptionName: subscription.name,
			amount: subscription.price,
			firstName: formData.firstName || "",
			lastName: formData.lastName || "",
			email: formData.email || "",
			phone: formData.phone || "",
			subscription: subscription,
			date: new Date().toLocaleDateString("ru-RU"),
		}

		setPurchaseData(orderData)
		setPurchaseComplete(true)

		localStorage.setItem("latestPurchase", JSON.stringify(orderData))
	}

	if (purchaseComplete && purchaseData) {
		return <ConfirmationScreen purchase={purchaseData} />
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-emerald-50 to-green-50 py-12'>
			<div className='max-w-4xl mx-auto px-4'>
				<motion.div
					className='bg-white rounded-3xl shadow-2xl p-8 mb-8 border border-emerald-200'
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}>
					<div className='flex flex-col lg:flex-row gap-8 items-start lg:items-center'>
						<div className='flex-1'>
							{subscription.popular && (
								<div className='bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg mb-4 inline-block'>
									<FaCrown className='inline mr-1' /> ПОПУЛЯРНЫЙ
								</div>
							)}
							<h1 className='text-3xl lg:text-4xl font-black text-gray-900 mb-6'>
								{subscription.name}
							</h1>

							<div className='grid grid-cols-2 gap-6 mb-8'>
								<div className='text-center p-6 bg-gradient-to-br from-emerald-50 to-green-50 rounded-2xl'>
									<div className='text-4xl font-black text-emerald-600 mb-2'>
										{subscription.visits}
									</div>
									<p className='text-gray-700 font-semibold'>
										Посещений в месяц
									</p>
								</div>
								<div className='text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl'>
									<div className='text-3xl font-bold text-blue-600 mb-2'>
										{subscription.duration} дней
									</div>
									<p className='text-gray-700 font-semibold'>Срок действия</p>
								</div>
							</div>

							<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
								{subscription.features.slice(0, 4).map((feature, idx) => (
									<div
										key={idx}
										className='flex items-center gap-3 p-4 bg-gray-50 rounded-xl'>
										<FaCheck className='text-emerald-500 text-xl flex-shrink-0' />
										<span className='font-semibold text-gray-800'>
											{feature}
										</span>
									</div>
								))}
							</div>
						</div>

						<div className='text-center lg:text-left'>
							<div className='bg-gradient-to-r from-emerald-500 to-green-600 text-white p-8 rounded-3xl shadow-2xl'>
								<p className='text-emerald-100 mb-4'>Итого к оплате</p>
								<div className='text-5xl lg:text-6xl font-black drop-shadow-lg'>
									{subscription.price}
								</div>
							</div>
						</div>
					</div>
				</motion.div>

				<PurchaseForm
					subscription={subscription}
					onSuccess={handleSuccess}
				/>
			</div>
		</div>
	)
}
