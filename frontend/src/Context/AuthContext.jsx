import React, { createContext } from 'react'
export const authDataContext=createContext()
const AuthContext = ({children}) => {
    let serverUrl="http://localhost:4000"
    const value={serverUrl}
  return (
    <div>
        <authDataContext.Provider value={value}>
             {children}
        </authDataContext.Provider>
    </div>
  )
}

export default AuthContext