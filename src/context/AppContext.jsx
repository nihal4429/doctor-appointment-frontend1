import React, { createContext, useContext, useMemo, useState } from 'react'
import { doctors, specialityData } from '../assets/assets'

const AppContext = createContext(null)

export const AppProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('')

const currencySymbol = '$'

  const value = useMemo(() => ({
    doctors,currencySymbol,
    specialityData,
    searchQuery,
    setSearchQuery,
  }), [searchQuery])

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}

export default AppContext


