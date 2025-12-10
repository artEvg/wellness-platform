import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
	FaUser,
	FaLock,
	FaEnvelope,
	FaPhone,
	FaArrowLeft,
} from "react-icons/fa"
import RegisterForm from "../components/auth/RegisterForm"
import { toast } from "react-toastify"

export default function RegisterPage() {
	const navigate = useNavigate()
	const [showPassword, setShowPassword] = useState(false)
	const [showConfirmPassword, setShowConfirmPassword] = useState(false)

	const handleSuccessRegister = () => {
		toast.success("Аккаунт успешно создан!")
		navigate("/login")
	}

	return (
		<motion.div
			className='min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4'
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.5 }}>
			<div className='max-w-md w-full space-y-8'>

				<motion.div
					className='flex items-center cursor-pointer'
					onClick={() => navigate(-1)}
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}>
					<FaArrowLeft className='mr-2' />
					<span className='text-gray-700 font-medium'>Назад</span>
				</motion.div>


				<motion.div
					className='bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50'
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.1 }}>
					<div className='text-center mb-8'>
						<div className='mx-auto w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg'>
							<FaUser className='text-3xl text-white' />
						</div>
						<h1 className='text-3xl font-bold text-gray-900 mb-2'>
							Регистрация
						</h1>
						<p className='text-gray-600'>Создайте аккаунт за 30 секунд</p>
					</div>

					<RegisterForm onSuccess={handleSuccessRegister} />

					<motion.div
						className='text-center mt-8 pt-6 border-t border-gray-200'
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.3 }}>
						<p className='text-sm text-gray-600 mb-4'>Уже есть аккаунт?</p>
						<Link
							to='/login'
							className='inline-flex items-center justify-center w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 px-4 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}>
							Войти в аккаунт
						</Link>
					</motion.div>
				</motion.div>
			</div>
		</motion.div>
	)
}
