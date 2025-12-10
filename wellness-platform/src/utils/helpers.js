export const formatDate = date => {
	return new Date(date).toLocaleDateString("ru-RU", {
		year: "numeric",
		month: "long",
		day: "numeric",
	})
}

export const formatTime = date => {
	return new Date(date).toLocaleTimeString("ru-RU", {
		hour: "2-digit",
		minute: "2-digit",
	})
}

export const getDaysRemaining = expiryDate => {
	const today = new Date()
	const expiry = new Date(expiryDate)
	const diff = expiry - today
	return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

export const validateEmail = email => {
	const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	return re.test(email)
}

export const validatePhone = phone => {
	const re = /^\+?[0-9]{10,15}$/
	return re.test(phone.replace(/\D/g, ""))
}

export const formatPrice = price => {
	return new Intl.NumberFormat("ru-RU", {
		style: "currency",
		currency: "RUB",
	}).format(price)
}


export const calculateProgress = (current, total) => {
	return Math.round((current / total) * 100)
}
