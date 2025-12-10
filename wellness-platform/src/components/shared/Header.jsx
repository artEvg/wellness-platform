import { useState } from "react"
import { Link } from "react-router-dom"
import { FaBars, FaTimes, FaBell } from "react-icons/fa"
import NotificationBadge from "./NotificationBadge"
import useUserStore from "../../store/userStore"

export default function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const { isAuthenticated, unreadCount } = useUserStore()

	return (
		<header className='bg-white shadow-md sticky top-0 z-50'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex justify-between items-center h-16'>
					<Link
						to='/'
						className='flex items-center gap-2 group'>
						<div
							className='w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg 
                          flex items-center justify-center group-hover:shadow-lg transition-shadow'>
							<span className='text-white font-bold text-lg'>W</span>
						</div>
						<span className='font-bold text-xl hidden sm:block text-gray-800'>
							Wellness Hub
						</span>
					</Link>

					<nav className='hidden md:flex gap-8 items-center'>
						<Link
							to='/'
							className='text-gray-700 hover:text-blue-600 transition'>
							Главная
						</Link>
						<Link
							to='/subscriptions'
							className='text-gray-700 hover:text-blue-600 transition'>
							Абонементы
						</Link>
						{isAuthenticated && (
							<Link
								to='/dashboard'
								className='text-gray-700 hover:text-blue-600 transition'>
								Личный кабинет
							</Link>
						)}
					</nav>

					<div className='flex items-center gap-4'>
						{isAuthenticated && (
							<Link
								to='/dashboard'
								className='relative'>
								<FaBell className='text-gray-700 text-xl hover:text-blue-600 transition' />
								{unreadCount > 0 && <NotificationBadge count={unreadCount} />}
							</Link>
						)}

						{!isAuthenticated ? (
							<Link
								to='/login'
								className='hidden sm:block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition'>
								Войти
							</Link>
						) : (
							<button className='hidden sm:block bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition'>
								Выход
							</button>
						)}

						<button
							className='md:hidden'
							onClick={() => setIsMenuOpen(!isMenuOpen)}>
							{isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
						</button>
					</div>
				</div>

				{isMenuOpen && (
					<nav className='md:hidden bg-gray-50 py-4 border-t'>
						<Link
							to='/'
							className='block px-4 py-2 text-gray-700 hover:bg-blue-50'>
							Главная
						</Link>
						<Link
							to='/subscriptions'
							className='block px-4 py-2 text-gray-700 hover:bg-blue-50'>
							Абонементы
						</Link>
						{!isAuthenticated ? (
							<Link
								to='/login'
								className='block px-4 py-2 text-gray-700 hover:bg-blue-50 font-semibold border-t'>
								Войти
							</Link>
						) : (
							<Link
								to='/dashboard'
								className='block px-4 py-2 text-gray-700 hover:bg-blue-50 font-semibold border-t'>
								Личный кабинет
							</Link>
						)}
					</nav>
				)}
			</div>
		</header>
	)
}
