import axios from 'axios';
import React, { createContext, useState, useEffect, useContext } from 'react';

// Create the AppContext
const AppContext = createContext();


export const AppProvider = ({ children }) => {



   const [showSidebar, setShowSidebar] = useState(false)

   const toggleSidebar=()=>{
        alert("hello")
         setShowSidebar(!showSidebar)
    }


    const closeSidebar=()=>{
        setShowSidebar(false)
    }


   
    return (
        <AppContext.Provider value={{ showSidebar,toggleSidebar,closeSidebar }}>
            {children}
        </AppContext.Provider>
    );
};



const useApp = () => {
    const context = useContext(AppContext)

    if (context == undefined) {

    }

    return context;
}


export default useApp