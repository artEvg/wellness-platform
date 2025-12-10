import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Header from "./components/shared/Header"
import Footer from "./components/shared/Footer"
import Home from "./pages/Home"
import SubscriptionsPage from "./pages/SubscriptionsPage"
import SubscriptionDetailPage from "./pages/SubscriptionDetailPage"
import PurchasePage from "./pages/PurchasePage"
import DashboardPage from "./pages/DashboardPage"
import NotFound from "./pages/NotFound"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import PageTransition from "./components/animations/PageTransition"
import { usePushPermission, useNotifications } from "./hooks/useNotifications"
import PushPermissionModal from "./components/notifications/PushPermissionModal"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

function App() {
	const push = usePushPermission()
	const notifications = useNotifications()
	return (
		<Router>
			<div className='min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100'>
				<Header />
				<main className='flex-grow'>
					<PageTransition>
						<Routes>
							<Route
								path='/'
								element={<Home />}
							/>
							<Route
								path='/subscriptions'
								element={<SubscriptionsPage />}
							/>
							<Route
								path='/subscription/:id'
								element={<SubscriptionDetailPage />}
							/>
							<Route
								path='/purchase'
								element={<PurchasePage />}
							/>
							<Route
								path='/dashboard'
								element={<DashboardPage />}
							/>
							<Route
								path='*'
								element={<NotFound />}
							/>

							<Route
								path='/login'
								element={<LoginPage />}
							/>
							<Route
								path='/register'
								element={<RegisterPage />}
							/>
						</Routes>
						<PushPermissionModal
							isOpen={push.showPushModal}
							onAllow={() => push.handlePushPermission(true)}
							onDeny={() => push.handlePushPermission(false)}
						/>
					</PageTransition>
				</main>
				<Footer />
				<ToastContainer
					position='top-right'
					autoClose={3000}
				/>
			</div>
		</Router>
	)
}

export default App
