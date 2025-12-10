import { motion } from "framer-motion"
import {
	FaCrown,
	FaCheckCircle,
	FaArrowRight,
	FaCalendarAlt,
} from "react-icons/fa"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

export default function SubscriptionCards({
	subscriptions = [],
	loading = false,
}) {
	const navigate = useNavigate()

	if (loading) {
		return (
			<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
				{[...Array(3)].map((_, i) => (
					<motion.div
						key={i}
						className='bg-white rounded-3xl p-8 shadow-xl animate-pulse'
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.1 }}>
						<div className='h-6 bg-gray-200 rounded mb-4'></div>
						<div className='h-12 bg-gray-200 rounded-xl mb-6'></div>
						<div className='space-y-3 mb-8'>
							{[...Array(4)].map((_, j) => (
								<div
									key={j}
									className='h-4 bg-gray-200 rounded w-3/4'></div>
							))}
						</div>
						<div className='h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl'></div>
					</motion.div>
				))}
			</div>
		)
	}

	return (
		<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
			{subscriptions.map((subscription, index) => (
				<motion.div
					key={subscription.id}
					className={`group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-4 relative overflow-hidden ${
						subscription.popular
							? "border-emerald-500 bg-gradient-to-br from-emerald-50 to-green-50"
							: "border-gray-100 hover:border-emerald-200"
					}`}
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: index * 0.1 }}>
					{subscription.popular && (
						<motion.div
							className='absolute -top-5 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg z-10'
							initial={{ scale: 0, rotate: -180 }}
							animate={{ scale: 1, rotate: 0 }}
							transition={{ type: "spring", stiffness: 300 }}>
							<FaCrown className='inline mr-1' /> ПОПУЛЯРНЫЙ
						</motion.div>
					)}

					<div className='text-center mb-8 pt-8'>
						<h3 className='text-3xl lg:text-4xl font-black text-gray-900 mb-4 group-hover:text-emerald-600 transition-all duration-300 leading-tight'>
							{subscription.name}
						</h3>
						<div className='text-4xl lg:text-5xl font-black text-emerald-600 mb-3 drop-shadow-lg'>
							{subscription.price}
						</div>
						<p className='text-gray-600 text-lg font-semibold'>
							{subscription.duration} дней
						</p>
					</div>

					<div className='space-y-3 mb-10'>
						{subscription.features.map((feature, featureIndex) => (
							<motion.div
								key={featureIndex}
								className='flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl group-hover:from-emerald-50 group-hover:to-green-50 transition-all duration-300 hover:shadow-md border border-gray-100 hover:border-emerald-200'
								initial={{ x: -20 }}
								whileHover={{ x: 10 }}
								transition={{ type: "spring", stiffness: 400 }}>
								<FaCheckCircle className='text-emerald-500 text-2xl flex-shrink-0 mt-1' />
								<span className='font-semibold text-gray-800 leading-relaxed'>
									{feature}
								</span>
							</motion.div>
						))}
					</div>

					<p className='text-gray-700 mb-10 text-center leading-relaxed px-4 text-lg bg-white/60 backdrop-blur-sm rounded-2xl py-4 shadow-sm'>
						{subscription.description}
					</p>

					<div className='space-y-4 pt-4'>
						<motion.button
							onClick={() => {
								toast.success(`📦 Добавлен в корзину: ${subscription.name}`, {
									position: "top-right",
									autoClose: 3000,
								})
								navigate("/purchase", { state: { subscription } })
							}}
							className={`w-full py-5 px-8 rounded-3xl font-black text-xl shadow-2xl transition-all duration-500 flex items-center justify-center gap-3 ${
								subscription.popular
									? "bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-green-700 hover:shadow-3xl hover:-translate-y-2 hover:scale-[1.02]"
									: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 hover:shadow-2xl hover:-translate-y-1.5 hover:scale-[1.02]"
							}`}
							whileHover={{ scale: 1.02, y: -4 }}
							whileTap={{ scale: 0.98 }}>
							Купить сейчас{" "}
							<FaArrowRight className='group-hover:translate-x-2 transition-transform' />
						</motion.button>

						<motion.div
							className='w-full'
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}>
							<Link
								to={`/subscription/${subscription.id}`}
								className='block w-full py-4 px-6 rounded-2xl font-bold text-lg text-center border-4 border-gray-200 hover:border-emerald-400 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 hover:text-emerald-700 transition-all duration-500 shadow-lg hover:shadow-xl bg-white'>
								Подробнее
								<FaArrowRight className='inline text-sm ml-2 group-hover:translate-x-2 transition-transform duration-300' />
							</Link>
						</motion.div>
					</div>
				</motion.div>
			))}
		</div>
	)
}
