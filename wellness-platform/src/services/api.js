import axios from "axios"


const API_BASE_URL =
	import.meta.env.VITE_API_URL || import.meta.env.DEV
		? "http://localhost:3001/api"
		: "/api"

const apiClient = axios.create({
	baseURL: API_BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
})


apiClient.interceptors.request.use(config => {
	const token = localStorage.getItem("authToken")
	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}
	return config
})


apiClient.interceptors.response.use(
	response => response,
	error => {
		if (error.response?.status === 401) {
			localStorage.removeItem("authToken")
			window.location.href = "/login"
		}
		return Promise.reject(error)
	}
)

export const subscriptionAPI = {
	getAllSubscriptions: () => apiClient.get("/subscriptions"),
	getSubscriptionById: id => apiClient.get(`/subscriptions/${id}`),
	purchaseSubscription: data => apiClient.post("/purchases", data),
	getUserPurchases: () => apiClient.get("/purchases/user"),
	updatePurchaseStatus: (purchaseId, status) =>
		apiClient.put(`/purchases/${purchaseId}/status`, { status }),
}

export const notificationAPI = {
	getNotifications: () => apiClient.get("/notifications"),
	markAsRead: id => apiClient.put(`/notifications/${id}/read`),
	savePushConsent: consent =>
		apiClient.post("/notifications/consent", { consent }),
}

export const bookingAPI = {
	getAvailableSlots: (serviceId, date) =>
		apiClient.get(`/bookings/slots?serviceId=${serviceId}&date=${date}`),
	createBooking: data => apiClient.post("/bookings", data),
	getMyBookings: () => apiClient.get("/bookings/user"),
}

export default apiClient
