import { useState, useCallback } from "react"
import useUserStore from "../store/userStore"

export const useAuth = () => {
	const { user, isAuthenticated, setUser, logout } = useUserStore()
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)

	const login = useCallback(
		async (email, password) => {
			setLoading(true)
			setError(null)

			try {
				const userData = { email, name: "User" }
				setUser(userData)
				localStorage.setItem("authToken", "mock-token")
				return userData
			} catch (err) {
				setError(err.message)
				throw err
			} finally {
				setLoading(false)
			}
		},
		[setUser]
	)

	const register = useCallback(
		async userData => {
			setLoading(true)
			setError(null)

			try {
				setUser(userData)
				localStorage.setItem("authToken", "mock-token")
				return userData
			} catch (err) {
				setError(err.message)
				throw err
			} finally {
				setLoading(false)
			}
		},
		[setUser]
	)

	const signOut = useCallback(() => {
		logout()
		localStorage.removeItem("authToken")
	}, [logout])

	return {
		user,
		isAuthenticated,
		loading,
		error,
		login,
		register,
		logout: signOut,
	}
}
