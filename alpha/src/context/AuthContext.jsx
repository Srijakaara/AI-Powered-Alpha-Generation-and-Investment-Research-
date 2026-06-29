import { useState } from 'react'
import { PERSONAS } from '../mock/personas'
import { AuthContext } from './auth-context'

const STORAGE_KEY = 'alpha.auth.personaId'

function readStoredPersona() {
  const id = localStorage.getItem(STORAGE_KEY)
  return PERSONAS.find((persona) => persona.id === id) ?? null
}

export function AuthProvider({ children }) {
  const [persona, setPersona] = useState(readStoredPersona)

  const login = (personaId) => {
    const found = PERSONAS.find((p) => p.id === personaId)
    if (!found) return
    localStorage.setItem(STORAGE_KEY, found.id)
    setPersona(found)
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setPersona(null)
  }

  return (
    <AuthContext.Provider value={{ persona, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
