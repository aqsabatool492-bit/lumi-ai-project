import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Splash from './components/Splash'
import Welcome from './pages/Welcome'
import ChooseService from './pages/ChooseService'
import { store } from './services/api'
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Background from './components/Background'
import AppLayout from './components/AppLayout'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Activity from './pages/Activity'
import NotFound from './pages/NotFound'

const Private = () => (useAuth().user ? <AppLayout /> : <Navigate to="/login" replace />)
const GuestOnly = () => (useAuth().user ? <Navigate to="/dashboard" replace /> : <Outlet />)

export default function App() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const [splash, setSplash] = useState(true)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <Background />
      <AnimatePresence>{splash && <Splash onDone={() => setSplash(false)} />}</AnimatePresence>
      <Routes>
        <Route path="/" element={!user && !store.get('lumi2_onboarded', false) ? <Navigate to="/welcome" replace /> : <Landing />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/choose-service" element={<ChooseService />} />
        <Route element={<GuestOnly />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
        <Route element={<Private />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile key={user?.service} />} />
          <Route path="/activity" element={<Activity />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
