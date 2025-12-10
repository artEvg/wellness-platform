import { useState } from "react"
import { motion } from "framer-motion"
import { FaLock } from "react-icons/fa"
import { toast } from "react-toastify"

export default function PurchaseForm({ subscription, onSuccess }) {
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		paymentMethod: "card",
		agreed: false,
	})

	const [loading, setLoading] = useState(false)

	const handleChange = e => {
		const { name, value, type, checked } = e.target
		setFormData(prev => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}))
	}

	const handleSubmit = async e => {
		e.preventDefault()

		if (!formData.agreed) {
			toast.error("Вы должны согласиться с условиями")
			return
		}

		setLoading(true)
		try {
			await new Promise(resolve => setTimeout(resolve, 1500))
			toast.success("Покупка успешна!")
			onSuccess(formData)
		} catch (error) {
			toast.error("Ошибка при обработке платежа")
		} finally {
			setLoading(false)
		}
	}

	return (
		<motion.form
			onSubmit={handleSubmit}
			className='bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}>
			<h2 className='text-3xl font-bold text-gray-800 mb-8'>
				Оформление покупки
			</h2>
			<div className='bg-blue-50 rounded-lg p-4 mb-8 border-l-4 border-blue-600'>
				<p className='text-gray-700'>
					Абонемент: <span className='font-bold'>{subscription?.name}</span>
				</p>
				<p className='text-gray-700'>
					Стоимость:{" "}
					<span className='text-2xl font-bold text-blue-600'>
						{subscription?.price}
					</span>
				</p>
			</div>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
				<div>
					<label className='block text-gray-700 font-semibold mb-2'>Имя</label>
					<input
						type='text'
						name='firstName'
						value={formData.firstName}
						onChange={handleChange}
						className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none 
                     focus:ring-2 focus:ring-blue-600'
						placeholder='Иван'
						required
					/>
				</div>
				<div>
					<label className='block text-gray-700 font-semibold mb-2'>
						Фамилия
					</label>
					<input
						type='text'
						name='lastName'
						value={formData.lastName}
						onChange={handleChange}
						className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none 
                     focus:ring-2 focus:ring-blue-600'
						placeholder='Иванов'
						required
					/>
				</div>
			</div>
			<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'>
				<div>
					<label className='block text-gray-700 font-semibold mb-2'>
						Email
					</label>
					<input
						type='email'
						name='email'
						value={formData.email}
						onChange={handleChange}
						className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none 
                     focus:ring-2 focus:ring-blue-600'
						placeholder='ivan@example.com'
						required
					/>
				</div>
				<div>
					<label className='block text-gray-700 font-semibold mb-2'>
						Телефон
					</label>
					<input
						type='tel'
						name='phone'
						value={formData.phone}
						onChange={handleChange}
						className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none 
                     focus:ring-2 focus:ring-blue-600'
						placeholder='+7 (999) 123-45-67'
						required
					/>
				</div>
			</div>
			<div className='mb-6'>
				<label className='block text-gray-700 font-semibold mb-4'>
					Способ оплаты
				</label>
				<div className='space-y-3'>
					{[
						{ value: "card", label: "Кредитная карта" },
						{ value: "yandex", label: "Яндекс.Касса" },
						{ value: "wallet", label: "Электронный кошелек" },
					].map(method => (
						<label
							key={method.value}
							className='flex items-center gap-3 cursor-pointer'>
							<input
								type='radio'
								name='paymentMethod'
								value={method.value}
								checked={formData.paymentMethod === method.value}
								onChange={handleChange}
								className='w-4 h-4'
							/>
							<span className='text-gray-700'>{method.label}</span>
						</label>
					))}
				</div>
			</div>
			<label className='flex items-start gap-3 mb-8'>
				<input
					type='checkbox'
					name='agreed'
					checked={formData.agreed}
					onChange={handleChange}
					className='w-5 h-5 mt-1'
				/>
				<span className='text-gray-700 text-sm'>
					Я согласен с условиями использования абонемента и политикой
					конфиденциальности
				</span>
			</label>

			<motion.button
				type='submit'
				disabled={loading}
				className='w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg 
                 hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center 
                 justify-center gap-2'
				whileHover={{ scale: 1.02 }}
				whileTap={{ scale: 0.98 }}>
				<FaLock /> {loading ? "Обработка..." : "Оплатить"}
			</motion.button>
		</motion.form>
	)
}
