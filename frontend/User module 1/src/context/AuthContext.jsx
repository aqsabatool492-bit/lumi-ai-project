import { createContext, useContext, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => api.current())
  const value = {
    user,
    login: async (data) => setUser(await api.login(data)),
    register: async (data) => setUser(await api.register(data)),
    logout: () => { api.logout(); setUser(null) },
    updateService: async (service) => setUser(await api.updateService(user.id, service)),
    updateProfile: async (changes) => setUser(await api.updateProfile(user.id, changes)),
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
