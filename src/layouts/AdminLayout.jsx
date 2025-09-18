import React from 'react'
import { Navigate, Outlet } from 'react-router'
import Sidebar from '../components/Sidebar'
import useAuth from '../contexts/AuthContext'
import Topbar from '../components/Topbar'

export default function AdminLayout() {

  const { loggedIn } = useAuth()
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const toggleSidebar = () => {
    // alert(sidebarOpen)
    setSidebarOpen(!sidebarOpen)
  }


  return (
    loggedIn ? <div className='relative'>

      <div
        className={`md:ml-[18%] 2xl:ml-[15%]
      ${sidebarOpen ? 'ml-[12%]' : ''}
        `}

      >
        {
          sidebarOpen && <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} toggleSidebar={toggleSidebar} />
        }

      </div>


      <Topbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} toggleSidebar={toggleSidebar} />


      <div
        className={`p-4 bg-neutral-100 min-h-screen pt-20 transition-all duration-300 
    ${sidebarOpen ? 'md:ml-[18%] 2xl:ml-[15%]' : 'ml-0'
          }
  `
        }
      >
        <Outlet />
      </div>
    </div> :
      <Navigate to='/login'></Navigate>
  )
}



