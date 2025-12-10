export default function Footer() {
	return (
		<footer className='bg-gray-900 text-gray-300 mt-20'>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
				<div className='grid grid-cols-1 md:grid-cols-4 gap-8 mb-8'>
					<div>
						<h3 className='text-white font-bold text-lg mb-4'>Wellness Hub</h3>
						<p className='text-sm text-gray-400'>
							Платформа управления абонементами и wellness услугами
						</p>
					</div>

					<div>
						<h4 className='text-white font-semibold mb-4'>Продукты</h4>
						<ul className='space-y-2 text-sm'>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Абонементы
								</a>
							</li>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Личный кабинет
								</a>
							</li>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Бронирование
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className='text-white font-semibold mb-4'>Поддержка</h4>
						<ul className='space-y-2 text-sm'>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									FAQ
								</a>
							</li>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Контакты
								</a>
							</li>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Политика
								</a>
							</li>
						</ul>
					</div>

					<div>
						<h4 className='text-white font-semibold mb-4'>Соцсети</h4>
						<ul className='space-y-2 text-sm'>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Instagram
								</a>
							</li>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Facebook
								</a>
							</li>
							<li>
								<a
									href='#'
									className='hover:text-blue-400 transition'>
									Telegram
								</a>
							</li>
						</ul>
					</div>
				</div>

				<div className='border-t border-gray-700 pt-8'>
					<p className='text-center text-sm text-gray-500'>
						© 2025 Wellness Hub. Все права защищены.
					</p>
				</div>
			</div>
		</footer>
	)
}
