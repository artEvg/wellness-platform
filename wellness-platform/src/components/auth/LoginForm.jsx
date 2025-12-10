import { useState } from "react"
import { motion } from "framer-motion"
import {
	FaEye,
	FaEyeSlash,
	FaSignInAlt,
	FaEnvelope,
	FaLock,
} from "react-icons/fa"
import useUserStore from "../../store/userStore"
import { toast } from "react-toastify"

export default function LoginForm({ onSuccess }) {
	const [formData, setFormData] = useState({
		email: "",
		password: "",
	})
	const [loading, setLoading] = useState(false)
	const [showPassword, setShowPassword] = useState(false)
	const { setUser, isAuthenticated } = useUserStore()

	const handleSubmit = async e => {
		e.preventDefault()
		setLoading(true)

		await new Promise(resolve => setTimeout(resolve, 1500))

		try {
			// Успешный логин
			const userData = {
				id: 1,
				name: "Иван Иванов",
				email: formData.email,
				avatar: null,
			}

			setUser(userData)
			localStorage.setItem("authToken", "mock-jwt-token-" + Date.now())
			toast.success("Вход выполнен успешно!")

			onSuccess?.()
		} catch (error) {
			toast.error("Неверный email или пароль")
		} finally {
			setLoading(false)
		}
	}

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
	}

	if (isAuthenticated) {
		return (
			<motion.div
				className='text-center py-12'
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}>
				<FaSignInAlt className='text-6xl text-green-500 mx-auto mb-4' />
				<h2 className='text-2xl font-bold text-gray-800 mb-2'>
					Успешный вход!
				</h2>
				<p className='text-gray-600'>Перенаправление в личный кабинет...</p>
			</motion.div>
		)
	}

	return (
		<motion.form
			onSubmit={handleSubmit}
			className='space-y-6'>
			<div>
				<label className='block text-sm font-semibold text-gray-700 mb-2'>
					Email
				</label>
				<div className='relative'>
					<FaEnvelope className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
					<input
						type='email'
						name='email'
						value={formData.email}
						onChange={handleChange}
						className='w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
						placeholder='ivan@example.com'
						required
						disabled={loading}
					/>
				</div>
			</div>

			<div>
				<label className='block text-sm font-semibold text-gray-700 mb-2'>
					Пароль
				</label>
				<div className='relative'>
					<FaLock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
					<input
						type={showPassword ? "text" : "password"}
						name='password'
						value={formData.password}
						onChange={handleChange}
						className='w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
						placeholder='••••••••'
						required
						disabled={loading}
					/>
					<button
						type='button'
						className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
						onClick={() => setShowPassword(!showPassword)}>
						{showPassword ? <FaEyeSlash /> : <FaEye />}
					</button>
				</div>
			</div>

			<div className='flex items-center justify-between'>
				<label className='flex items-center text-sm'>
					<input
						type='checkbox'
						className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
					/>
					<span className='ml-2 text-gray-600'>Запомнить меня</span>
				</label>
				<a
					href='#'
					className='text-sm text-blue-600 hover:text-blue-700 font-semibold'>
					Забыли пароль?
				</a>
			</div>

			<motion.button
				type='submit'
				disabled={loading}
				className='w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200'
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
						Вход...
					</>
				) : (
					"Войти"
				)}
			</motion.button>
		</motion.form>
	)
}
