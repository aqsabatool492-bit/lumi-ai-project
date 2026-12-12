import { createContext, useContext, useState } from 'react'
import { SERVICES } from '../config/services'
import { store } from '../services/api'
import { useAuth } from './AuthContext'

const Ctx = createContext(null)
export const useService = () => useContext(Ctx)

export function ServiceProvider({ children }) {
  const { user, updateService } = useAuth()
  const [chosen, setChosen] = useState(() => store.get('lumi2_service', 'university'))
  const id = SERVICES[user?.service] ? user.service : chosen

  const choose = async (next) => {
    store.set('lumi2_service', next)
    setChosen(next)
    if (user) await updateService(next)
  }
  return <Ctx.Provider value={{ id, service: SERVICES[id], choose }}>{children}</Ctx.Provider>
}
