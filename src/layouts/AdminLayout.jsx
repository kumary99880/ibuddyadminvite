import React from 'react'
import { Navigate, Outlet } from 'react-router'
import Sidebar from '../components/Sidebar'
import useAuth from '../contexts/AuthContext'
import Topbar from '../components/Topbar'

export default function AdminLayout() {

  const { loggedIn } = useAuth()

  const [showMobileSidebar, setShowMobileSidebar] = React.useState(false)

  return (
    loggedIn ? <div className='relative'>
      <div className='h-screen fixed top-0 bottom-0 left-0 right-0 bg-neutral-100 -z-10'></div>
      <Sidebar showMobileSidebar={showMobileSidebar} onClose={()=>{
        setShowMobileSidebar(false)
      }} />

      <Topbar onSidebarToggle={()=>{
        setShowMobileSidebar(!showMobileSidebar)
      }} />

      <div className='md:ml-[18%] 2xl:ml-[15%] ml-0 p-4 bg-neutral-100 min-h-screen pt-20'>
        <Outlet></Outlet>
      </div>
    </div> :
      <Navigate to='/login'></Navigate>
  )
}
