import { useState } from "react"
import { motion } from "framer-motion"
import {
	FaUser,
	FaEnvelope,
	FaPhone,
	FaLock,
	FaEye,
	FaEyeSlash,
} from "react-icons/fa"
import useUserStore from "../../store/userStore"
import { toast } from "react-toastify"

export default function RegisterForm({ onSuccess }) {
	const [formData, setFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		phone: "",
		password: "",
		confirmPassword: "",
	})
	const [loading, setLoading] = useState(false)
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)
	const { setUser } = useUserStore()

	const handleSubmit = async e => {
		e.preventDefault()

		if (formData.password !== formData.confirmPassword) {
			toast.error("Пароли не совпадают")
			return
		}

		if (formData.password.length < 6) {
			toast.error("Пароль должен содержать минимум 6 символов")
			return
		}

		setLoading(true)

		await new Promise(resolve => setTimeout(resolve, 2000))

		try {
			const userData = {
				id: Date.now(),
				name: `${formData.firstName} ${formData.lastName}`,
				email: formData.email,
				phone: formData.phone,
				avatar: null,
			}

			setUser(userData)
			localStorage.setItem("authToken", "mock-jwt-token-" + Date.now())
			toast.success("Регистрация завершена!")

			onSuccess?.()
		} catch (error) {
			toast.error("Ошибка при регистрации")
		} finally {
			setLoading(false)
		}
	}

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
	}

	return (
		<motion.form
			onSubmit={handleSubmit}
			className='space-y-5'>
			<div className='grid grid-cols-2 gap-4'>
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Имя
					</label>
					<div className='relative'>
						<FaUser className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm' />
						<input
							type='text'
							name='firstName'
							value={formData.firstName}
							onChange={handleChange}
							className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200'
							placeholder='Иван'
							required
							disabled={loading}
						/>
					</div>
				</div>
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Фамилия
					</label>
					<div className='relative'>
						<FaUser className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm' />
						<input
							type='text'
							name='lastName'
							value={formData.lastName}
							onChange={handleChange}
							className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200'
							placeholder='Иванов'
							required
							disabled={loading}
						/>
					</div>
				</div>
			</div>

			<div className='grid grid-cols-2 gap-4'>
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Email
					</label>
					<div className='relative'>
						<FaEnvelope className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm' />
						<input
							type='email'
							name='email'
							value={formData.email}
							onChange={handleChange}
							className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200'
							placeholder='ivan@example.com'
							required
							disabled={loading}
						/>
					</div>
				</div>
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Телефон
					</label>
					<div className='relative'>
						<FaPhone className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm' />
						<input
							type='tel'
							name='phone'
							value={formData.phone}
							onChange={handleChange}
							className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200'
							placeholder='+7 (999) 123-45-67'
							required
							disabled={loading}
						/>
					</div>
				</div>
			</div>

			<div className='space-y-3'>
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Пароль
					</label>
					<div className='relative'>
						<FaLock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm' />
						<input
							type={showPassword ? "text" : "password"}
							name='password'
							value={formData.password}
							onChange={handleChange}
							className='w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200'
							placeholder='••••••••'
							required
							minLength={6}
							disabled={loading}
						/>
						<button
							type='button'
							className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
							onClick={() => setShowPassword(!showPassword)}>
							{showPassword ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
						</button>
					</div>
				</div>
				<div>
					<label className='block text-sm font-semibold text-gray-700 mb-2'>
						Подтверждение пароля
					</label>
					<div className='relative'>
						<FaLock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm' />
						<input
							type={showConfirmPassword ? "text" : "password"}
							name='confirmPassword'
							value={formData.confirmPassword}
							onChange={handleChange}
							className='w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition duration-200'
							placeholder='••••••••'
							required
							disabled={loading}
						/>
						<button
							type='button'
							className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
							onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
							{showConfirmPassword ? (
								<FaEye size={16} />
							) : (
								<FaEyeSlash size={16} />
							)}
						</button>
					</div>
				</div>
			</div>

			<label className='flex items-start space-x-3'>
				<input
					type='checkbox'
					className='mt-1 h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded'
					required
					disabled={loading}
				/>
				<span className='text-sm text-gray-600 leading-6'>
					Согласен с{" "}
					<a
						href='#'
						className='text-emerald-600 hover:text-emerald-700 font-semibold'>
						условиями использования
					</a>{" "}
					и{" "}
					<a
						href='#'
						className='text-emerald-600 hover:text-emerald-700 font-semibold'>
						политикой конфиденциальности
					</a>
				</span>
			</label>

			<motion.button
				type='submit'
				disabled={loading}
				className='w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:from-emerald-700 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200'
				whileHover={{ scale: 1.02 }}
				whileTap={{ scale: 0.98 }}>
				{loading ? (
					<>
						<svg
							className='animate-spin -ml-1 mr-3 h-5 w-5 text-white inline'
							xmlns='http://www.w3.org/2000/svg'
							fill='none'
							viewBox='0 0 24 24'>
							<circle
								className='opacity-25'
								cx='12'
								cy='12'
								r='10'
								stroke='currentColor'
								strokeWidth='4'></circle>
							<path
								className='opacity-75'
								fill='currentColor'
								d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
						</svg>
						Создание аккаунта...
					</>
				) : (
					"Создать аккаунт"
				)}
			</motion.button>
		</motion.form>
	)
}
