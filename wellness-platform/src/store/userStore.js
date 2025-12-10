import { create } from "zustand"

const useUserStore = create(set => ({
	user: null,
	isAuthenticated: false,
	subscriptions: [],
	notifications: [],
	unreadCount: 0,

	setUser: user => set({ user, isAuthenticated: !!user }),

	setSubscriptions: subscriptions => set({ subscriptions }),

	setNotifications: notifications => {
		const unreadCount = notifications.filter(n => !n.read).length
		set({ notifications, unreadCount })
	},

	markNotificationAsRead: id =>
		set(state => ({
			notifications: state.notifications.map(n =>
				n.id === id ? { ...n, read: true } : n
			),
			unreadCount: Math.max(0, state.unreadCount - 1),
		})),

	logout: () => set({ user: null, isAuthenticated: false, subscriptions: [] }),
}))

export default useUserStore
