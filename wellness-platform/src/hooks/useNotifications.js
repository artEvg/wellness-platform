import { useState, useCallback, useEffect, useRef } from "react"
import { toast } from "react-toastify"
import useUserStore from "../store/userStore"
import { notificationAPI } from "../services/api"

export const useNotifications = () => {
	const { notifications, setNotifications, markNotificationAsRead } =
		useUserStore()
	const [loading, setLoading] = useState(false)
	const [hasUnread, setHasUnread] = useState(false)
	const intervalRef = useRef(null)
	const isMountedRef = useRef(true)

	const fetchNotifications = useCallback(async () => {
		if (!navigator.onLine) {
			console.log("Offline - skipping notifications fetch")
			return
		}

		setLoading(true)
		try {
			const response = await notificationAPI.getNotifications()
			if (isMountedRef.current) {
				setNotifications(response.data)

				const unreadCount = response.data.filter(n => !n.read).length
				setHasUnread(unreadCount > 0)
			}
		} catch (error) {
			console.error("Error fetching notifications:", error)
			if (isMountedRef.current) {
				toast.error("Ошибка загрузки уведомлений")
			}
		} finally {
			if (isMountedRef.current) {
				setLoading(false)
			}
		}
	}, [setNotifications])

	const markAsRead = useCallback(
		async id => {
			try {
				await notificationAPI.markAsRead(id)
				markNotificationAsRead(id)

				setHasUnread(prev => {
					const currentUnread = notifications.filter(
						n => !n.read && n.id !== id
					).length
					return currentUnread > 0
				})

				toast.success("Уведомление прочитано")
			} catch (error) {
				console.error("Error marking notification as read:", error)
				toast.error("Ошибка отметки уведомления")
			}
		},
		[markNotificationAsRead, notifications]
	)

	const markAllAsRead = useCallback(async () => {
		try {
			const unreadNotifications = notifications.filter(n => !n.read)
			if (unreadNotifications.length === 0) return

			await Promise.all(
				unreadNotifications.map(n => notificationAPI.markAsRead(n.id))
			)

			unreadNotifications.forEach(n => markNotificationAsRead(n.id))
			setHasUnread(false)

			toast.success("Все уведомления прочитаны")
		} catch (error) {
			console.error("Error marking all as read:", error)
			toast.error("Ошибка отметки уведомлений")
		}
	}, [notifications, markNotificationAsRead])

	useEffect(() => {
		fetchNotifications()

		const startPolling = () => {
			if (intervalRef.current) clearInterval(intervalRef.current)

			intervalRef.current = setInterval(() => {
				if (document.visibilityState === "visible" && navigator.onLine) {
					fetchNotifications()
				}
			}, 30000)
		}

		const stopPolling = () => {
			if (intervalRef.current) {
				clearInterval(intervalRef.current)
				intervalRef.current = null
			}
		}

		startPolling()

		const handleVisibilityChange = () => {
			if (document.visibilityState === "visible") {
				startPolling()
			} else {
				stopPolling()
			}
		}

		document.addEventListener("visibilitychange", handleVisibilityChange)
		window.addEventListener("online", fetchNotifications)
		window.addEventListener("offline", () => console.log("Offline mode"))

		return () => {
			isMountedRef.current = false
			stopPolling()
			document.removeEventListener("visibilitychange", handleVisibilityChange)
			window.removeEventListener("online", fetchNotifications)
			window.removeEventListener("offline", () => {})
		}
	}, [fetchNotifications])

	useEffect(() => {
		return () => {
			isMountedRef.current = false
			if (intervalRef.current) {
				clearInterval(intervalRef.current)
			}
		}
	}, [])

	return {
		notifications,
		loading,
		hasUnread,
		fetchNotifications,
		markAsRead,
		markAllAsRead,
	}
}

export function usePushPermission() {
	const [showPushModal, setShowPushModal] = useState(false)
	const [hasAskedPush, setHasAskedPush] = useState(false)

	useEffect(() => {
		const hasAskedBefore = localStorage.getItem("pushPermissionAsked")

		if (!hasAskedBefore) {
			const timer = setTimeout(() => {
				setShowPushModal(true)
			}, 2000)
			return () => clearTimeout(timer)
		} else {
			setHasAskedPush(true)
		}
	}, [])

	const handlePushPermission = useCallback(async granted => {
		localStorage.setItem("pushPermissionAsked", "true")
		localStorage.setItem("pushPermissionGranted", granted.toString())
		setShowPushModal(false)

		toast.success(granted ? "Уведомления разрешены" : "Уведомления отклонены")
	}, [])

	return {
		showPushModal,
		hasAskedPush,
		handlePushPermission,
	}
}
