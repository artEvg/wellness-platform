import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaLock, FaTimes, FaSpinner } from "react-icons/fa"
import { subscriptionAPI } from "../../services/api"
import { toast } from "react-toastify"

export default function PaymentModal({
	isOpen,
	subscription,
	onClose,
	onSuccess,
}) {
	const [loading, setLoading] = useState(false)
	const [paymentStatus, setPaymentStatus] = useState("idle")

	const handlePayment = async () => {
		setLoading(true)
		setPaymentStatus("processing")

		try {
			const response = await subscriptionAPI.purchaseSubscription({
				subscriptionId: subscription.id,
				paymentMethod: "card",
				amount: subscription.price,
			})

			setPaymentStatus("success")
			toast.success("Платеж успешен!")

			setTimeout(() => {
				onSuccess()
				onClose()
			}, 2000)
		} catch (error) {
			setPaymentStatus("error")
			toast.error("Ошибка при обработке платежа")
			setLoading(false)
		}
	}

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}>
					<motion.div
						className='bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8'
						initial={{ scale: 0.8, y: 20 }}
						animate={{ scale: 1, y: 0 }}
						exit={{ scale: 0.8, y: 20 }}>
						{paymentStatus === "idle" || paymentStatus === "processing" ? (
							<>
								<div className='flex justify-between items-center mb-6'>
									<h2 className='text-2xl font-bold text-gray-800'>Оплата</h2>
									{!loading && (
										<button
											onClick={onClose}
											className='text-gray-400 hover:text-gray-600'>
											<FaTimes />
										</button>
									)}
								</div>

								<div className='bg-blue-50 rounded-lg p-4 mb-6 border-l-4 border-blue-600'>
									<p className='text-gray-700 mb-2'>
										Абонемент:{" "}
										<span className='font-bold'>{subscription?.name}</span>
									</p>
									<p className='text-gray-700'>
										Сумма:{" "}
										<span className='text-2xl font-bold text-blue-600'>
											{subscription?.price}
										</span>
									</p>
								</div>

								{loading && (
									<motion.div
										className='flex flex-col items-center justify-center py-8'
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}>
										<motion.div
											animate={{ rotate: 360 }}
											transition={{ duration: 2, repeat: Infinity }}
											className='text-4xl text-blue-600 mb-4'>
											<FaSpinner />
										</motion.div>
										<p className='text-gray-600 text-center'>
											Обработка платежа...
										</p>
									</motion.div>
								)}

								{!loading && (
									<>
										<div className='space-y-4 mb-6'>
											<div>
												<label className='block text-gray-700 font-semibold mb-2'>
													Номер карты
												</label>
												<input
													type='text'
													placeholder='1234 5678 9012 3456'
													className='w-full px-4 py-2 border border-gray-300 rounded-lg 
                                   focus:outline-none focus:ring-2 focus:ring-blue-600'
													maxLength='19'
												/>
											</div>
											<div className='grid grid-cols-2 gap-4'>
												<div>
													<label className='block text-gray-700 font-semibold mb-2'>
														Месяц/Год
													</label>
													<input
														type='text'
														placeholder='MM/YY'
														className='w-full px-4 py-2 border border-gray-300 rounded-lg 
                                     focus:outline-none focus:ring-2 focus:ring-blue-600'
													/>
												</div>
												<div>
													<label className='block text-gray-700 font-semibold mb-2'>
														CVV
													</label>
													<input
														type='text'
														placeholder='123'
														className='w-full px-4 py-2 border border-gray-300 rounded-lg 
                                     focus:outline-none focus:ring-2 focus:ring-blue-600'
														maxLength='3'
													/>
												</div>
											</div>
										</div>

										<div className='flex items-center gap-2 text-gray-600 text-sm mb-6'>
											<FaLock /> Платеж защищен 256-bit шифрованием
										</div>

										<motion.button
											onClick={handlePayment}
											className='w-full bg-blue-600 text-white py-3 rounded-lg font-bold 
                               hover:bg-blue-700 transition flex items-center justify-center gap-2'
											whileHover={{ scale: 1.02 }}
											whileTap={{ scale: 0.98 }}>
											Оплатить {subscription?.price}
										</motion.button>
									</>
								)}
							</>
						) : paymentStatus === "success" ? (
							<motion.div
								className='text-center py-8'
								initial={{ opacity: 0, scale: 0.8 }}
								animate={{ opacity: 1, scale: 1 }}>
								<motion.div
									className='text-6xl text-green-500 mb-4 flex justify-center'
									animate={{ scale: [0.8, 1.1, 1] }}
									transition={{ duration: 0.5 }}>
									✓
								</motion.div>
								<h3 className='text-2xl font-bold text-gray-800 mb-2'>
									Платеж успешен!
								</h3>
								<p className='text-gray-600'>Ваш абонемент активирован</p>
							</motion.div>
						) : (
							<motion.div
								className='text-center py-8'
								initial={{ opacity: 0, scale: 0.8 }}
								animate={{ opacity: 1, scale: 1 }}>
								<div className='text-6xl text-red-500 mb-4 flex justify-center'>
									✕
								</div>
								<h3 className='text-2xl font-bold text-gray-800 mb-2'>
									Ошибка платежа
								</h3>
								<p className='text-gray-600 mb-6'>
									Пожалуйста, проверьте данные и попробуйте снова
								</p>
								<button
									onClick={() => setPaymentStatus("idle")}
									className='w-full bg-blue-600 text-white py-2 rounded-lg 
                           hover:bg-blue-700 transition font-semibold'>
									Попробовать снова
								</button>
							</motion.div>
						)}
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}
