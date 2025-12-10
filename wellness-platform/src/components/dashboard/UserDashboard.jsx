import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaUser, FaEdit, FaSave } from "react-icons/fa"
import { toast } from "react-toastify"

export default function UserDashboard({ user: initialUser }) {
	const [user, setUser] = useState(
		initialUser || {
			name: "Иван Иванов",
			email: "ivan@example.com",
			phone: "+7 (999) 123-45-67",
			joinDate: new Date("2024-01-15"),
		}
	)
	const [isEditing, setIsEditing] = useState(false)
	const [formData, setFormData] = useState(user)

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
	}

	const handleSave = async () => {
		try {
			setUser(formData)
			setIsEditing(false)
			toast.success("Профиль обновлен")
		} catch (error) {
			toast.error("Ошибка при обновлении профиля")
		}
	}

	return (
		<motion.div
			className='bg-white rounded-xl shadow-md p-6 mb-8'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}>
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-4'>
					<div
						className='w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 
                        rounded-full flex items-center justify-center'>
						<FaUser className='text-white text-2xl' />
					</div>
					<div>
						<h2 className='text-2xl font-bold text-gray-800'>
							{isEditing ? "Редактирование профиля" : user.name}
						</h2>
						<p className='text-gray-600'>{user.email}</p>
					</div>
				</div>
				<button
					onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
					className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 
                   rounded-lg hover:bg-blue-700 transition font-semibold'>
					{isEditing ? <FaSave /> : <FaEdit />}
					{isEditing ? "Сохранить" : "Редактировать"}
				</button>
			</div>

			{isEditing && (
				<motion.div
					className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t'
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "auto" }}>
					<div>
						<label className='block text-gray-700 font-semibold mb-2'>
							Имя
						</label>
						<input
							type='text'
							name='name'
							value={formData.name}
							onChange={handleChange}
							className='w-full px-4 py-2 border border-gray-300 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-blue-600'
						/>
					</div>
					<div>
						<label className='block text-gray-700 font-semibold mb-2'>
							Email
						</label>
						<input
							type='email'
							name='email'
							value={formData.email}
							onChange={handleChange}
							className='w-full px-4 py-2 border border-gray-300 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-blue-600'
						/>
					</div>
					<div className='md:col-span-2'>
						<label className='block text-gray-700 font-semibold mb-2'>
							Телефон
						</label>
						<input
							type='tel'
							name='phone'
							value={formData.phone}
							onChange={handleChange}
							className='w-full px-4 py-2 border border-gray-300 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-blue-600'
						/>
					</div>
				</motion.div>
			)}
		</motion.div>
	)
}
