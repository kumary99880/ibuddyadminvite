// import { Menu } from 'lucide-react'
// import React from 'react'
// import Dropdown from './Dropdown'
// import useAuth from '../contexts/AuthContext'
// import useApp from '../contexts/AppContext'
// import { X } from 'lucide-react'

// export default function Topbar({ toggleSidebar, sidebarOpen }) {

//     const { user, logout } = useAuth()

//     // const {toggleSidebar}=useApp()
//     return (
//         <div className={`h-16 px-4 flex items-center bg-white shadow-sm fixed top-0 md:left-[18%] 2xl:left-[15%] md:w-[82%] 2xl:w-[85%]
//          ${sidebarOpen ? "ml-0" : ""}
//            right-0 z-10 gap-3`}>
//             {
//                 sidebarOpen ?

//                     <button
//                         className={`btn btn-ghost btn-sm ${sidebarOpen ? '' :'hidden'}`}
//                         onClick={toggleSidebar}
//                     >
//                         <X size={18} />
//                     </button>
//                     :

//                     <Menu size={17}
//                         className={`${sidebarOpen ? 'md:hidden' :'block'} btn btn-ghost btn-sm `}
//                         onClick={() => {

//                             toggleSidebar()
//                         }}
//                     />
//             }


//             <div className='flex-1 font-semibold overflow-ellipsis line-clamp-1'>

//             </div>


//             <div className="ms-3 relative">
//                 <Dropdown>
//                     <Dropdown.Trigger>
//                         <span className="inline-flex rounded-md">
//                             <button
//                                 type="button"
//                                 className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
//                             >
//                                 {user?.name}

//                                 <svg
//                                     className="ms-2 -me-0.5 h-4 w-4"
//                                     xmlns="http://www.w3.org/2000/svg"
//                                     viewBox="0 0 20 20"
//                                     fill="currentColor"
//                                 >
//                                     <path
//                                         fillRule="evenodd"
//                                         d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
//                                         clipRule="evenodd"
//                                     />
//                                 </svg>
//                             </button>
//                         </span>
//                     </Dropdown.Trigger>

//                     <Dropdown.Content>
//                         <Dropdown.Link onClick={(e) => {
//                             e.preventDefault()
//                             logout()
//                         }
//                         }>
//                             Log Out
//                         </Dropdown.Link>

//                     </Dropdown.Content>
//                 </Dropdown>
//             </div>
//         </div>

//     )
// }







import { Menu, X } from "lucide-react";
import React from "react";
import Dropdown from "./Dropdown";
import useAuth from "../contexts/AuthContext";

export default function Topbar({ toggleSidebar, sidebarOpen }) {
  const { user, logout } = useAuth();

  return (
    <div
      className={`
        h-16 px-4 flex items-center bg-white shadow-sm fixed top-0 right-0 z-10 gap-3 transition-all duration-300
        ${sidebarOpen ? "md:left-[18%] 2xl:left-[15%] md:w-[82%] 2xl:w-[85%]" : "left-0 w-full"}
      `}
    >
      {/* Toggle Button */}
      <button
        className="btn btn-ghost btn-sm"
        onClick={toggleSidebar}
      >
        {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Page Title / Placeholder */}
      <div className="flex-1 font-semibold truncate"></div>

      {/* User Dropdown */}
      <div className="ms-3 relative">
        <Dropdown>
          <Dropdown.Trigger>
            <span className="inline-flex rounded-md">
              <button
                type="button"
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
              >
                {user?.name}

                <svg
                  className="ms-2 -me-0.5 h-4 w-4"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </span>
          </Dropdown.Trigger>

          <Dropdown.Content>
            <Dropdown.Link
              onClick={(e) => {
                e.preventDefault();
                logout();
              }}
            >
              Log Out
            </Dropdown.Link>
          </Dropdown.Content>
        </Dropdown>
      </div>
    </div>
  );
}

