import React from 'react'
import { Navigate, Outlet } from 'react-router'
import Sidebar from '../components/Sidebar'
import useAuth from '../contexts/AuthContext'

export default function AdminLayout() {

    const {loggedIn}=useAuth()
  return (
    loggedIn? <div>
        <Sidebar />
       <div className='ml-[18%] 2xl:ml-[15%] p-4 bg-neutral-100 min-h-screen'>
       <Outlet></Outlet>
       </div>
    </div>:
    <Navigate to='/login'></Navigate>
  )
}
