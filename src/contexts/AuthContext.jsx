import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the AuthContext
const AuthContext = createContext();


export const AuthProvider = ({ children }) => {



    const [loggedIn, setLoggedIn] = useState(localStorage.getItem('loggedIn'));

    useEffect(() => {

    }, []);


    const login=(token,uid)=>{
        setLoggedIn(true)
        localStorage.setItem('loggedIn', true)
        localStorage.setItem('token', token)
        localStorage.setItem('uid', uid)
    }
    return (
        <AuthContext.Provider value={{ loggedIn, login }}>
            {children}
        </AuthContext.Provider>
    );
};



const useAuth = () => {
    const context = useContext(AuthContext)

    if (context == undefined) {

    }

    return context;
}


export default useAuth