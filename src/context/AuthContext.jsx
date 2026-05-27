import { createContext, useState } from "react";

export const AuthContext = createContext()

export default function AuthProvider({children}){
    const [user,setUser]= useState(
        JSON.parse(localStorage.getItem("user")) || null
    )

    const login = (email, password)=>{

        // Store logged-in user details in Local Storage or Context API
        if(email ==='admin@gmail.com' && password ==='admin123'){
            const userData ={
                email,
                role:'admin',
                token:"admin123"
            }
            setUser(userData)
            localStorage.setItem("user", JSON.stringify(userData))
            return true
        }
        if(email ==='user@gmail.com' && password ==='user123'){
            const userData ={
                email,
                role:'user',
                token:"user123"
            }
            setUser(userData)
            localStorage.setItem("user", JSON.stringify(userData))
            return true
        }
        return false
    }

    const logout =()=>{
        setUser(null)
        localStorage.removeItem("user")
    }
    
    return (
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}