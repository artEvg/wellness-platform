import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { FaHome } from "react-icons/fa"

export default function NotFound() {
	return (
		<motion.div
			className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br 
                 from-blue-50 to-blue-100 px-4'
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}>
			<motion.div
				className='text-center'
				initial={{ y: 20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ delay: 0.1 }}>
				<motion.h1
					className='text-9xl font-bold text-blue-600 mb-4'
					animate={{ scale: [1, 1.1, 1] }}
					transition={{ duration: 2, repeat: Infinity }}>
					404
				</motion.h1>
				<h2 className='text-4xl font-bold text-gray-800 mb-4'>
					Страница не найдена
				</h2>
				<p className='text-gray-600 text-lg mb-8 max-w-md'>
					Похоже, вы пошли не в ту сторону. Эта страница не существует или была
					перемещена.
				</p>

				<motion.div
					className='space-y-4'
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ delay: 0.3 }}>
					<Link
						to='/'
						className='inline-flex items-center gap-2 bg-blue-600 text-white 
                     px-8 py-3 rounded-lg hover:bg-blue-700 transition font-bold'>
						<FaHome /> Вернуться на главную
					</Link>
					<p className='text-gray-600'>
						или{" "}
						<Link
							to='/subscriptions'
							className='text-blue-600 hover:text-blue-800 font-semibold'>
							выберите абонемент
						</Link>
					</p>
				</motion.div>
			</motion.div>

			<motion.div
				className='absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20'
				animate={{ y: [0, -20, 0] }}
				transition={{ duration: 3, repeat: Infinity }}
			/>
			<motion.div
				className='absolute bottom-20 right-10 w-32 h-32 bg-blue-300 rounded-full opacity-20'
				animate={{ y: [0, 20, 0] }}
				transition={{ duration: 3, repeat: Infinity }}
			/>
		</motion.div>
	)
}
