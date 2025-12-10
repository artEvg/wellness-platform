import { useState } from "react"
import { motion } from "framer-motion"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

export default function SubscriptionSlider({ items }) {
	const [sliderRef, setSliderRef] = useState(null)

	const settings = {
		dots: true,
		infinite: true,
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 5000,
		responsive: [
			{
				breakpoint: 1024,
				settings: { slidesToShow: 2 },
			},
			{
				breakpoint: 640,
				settings: { slidesToShow: 1 },
			},
		],
	}

	return (
		<div className='relative'>
			<motion.button
				onClick={() => sliderRef?.slickPrev()}
				className='absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 
                 z-10 bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition'
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.9 }}>
				<FaChevronLeft size={20} />
			</motion.button>

			<Slider
				ref={setSliderRef}
				{...settings}>
				{items?.map(item => (
					<motion.div
						key={item.id}
						className='px-4'
						whileHover={{ y: -10 }}></motion.div>
				))}
			</Slider>

			<motion.button
				onClick={() => sliderRef?.slickNext()}
				className='absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 
                 z-10 bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition'
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.9 }}>
				<FaChevronRight size={20} />
			</motion.button>
		</div>
	)
}
