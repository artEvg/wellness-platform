import { motion, AnimatePresence } from "framer-motion"
import { FaBell, FaTimes } from "react-icons/fa"

export default function PushPermissionModal({
	isOpen,
	onAllow,
	onDeny,
	onClose,
}) {
	if (!isOpen) return null

	return (
		<AnimatePresence>
			<motion.div
				className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4'
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				exit={{ opacity: 0 }}>
				<motion.div
					className='bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8'
					initial={{ scale: 0.8, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					exit={{ scale: 0.8, opacity: 0 }}>
					<div className='flex items-center justify-between mb-6'>
						<div className='flex items-center gap-3'>
							<div className='bg-blue-100 p-3 rounded-lg'>
								<FaBell className='text-blue-600 text-2xl' />
							</div>
							<h2 className='text-2xl font-bold text-gray-800'>Уведомления</h2>
						</div>
						<button
							onClick={onClose}
							className='text-gray-400 hover:text-gray-600 p-1'>
							<FaTimes />
						</button>
					</div>

					<p className='text-gray-700 mb-6 leading-relaxed'>
						Получайте уведомления о новых абонементах, скидках и напоминания о
						ваших бронированиях. Вы можете изменить настройки в любой момент.
					</p>

					<div className='space-y-3 mb-6'>
						<motion.button
							onClick={onAllow}
							className='w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2'
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}>
							<FaBell className='text-lg' /> Разрешить уведомления
						</motion.button>
						<motion.button
							onClick={onDeny}
							className='w-full bg-gray-100 text-gray-700 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition-all duration-300'
							whileHover={{ scale: 1.02 }}
							whileTap={{ scale: 0.98 }}>
							Не сейчас
						</motion.button>
					</div>

					<p className='text-xs text-gray-500 text-center leading-relaxed'>
						Уведомления помогут вам не забыть о важных событиях и специальных
						предложениях
					</p>
				</motion.div>
			</motion.div>
		</AnimatePresence>
	)
}
