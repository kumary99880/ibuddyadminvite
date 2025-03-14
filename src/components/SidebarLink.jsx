import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router';
import useApp from '../contexts/AppContext';

export default function SidebarLink({ title, icon, href, children, badge }) {

    const [expand, setExpand] = useState(false);

    var active = false;

    const {closeSidebar}=useApp()



    const location=useLocation()

    if (location.pathname == href) {
        active = true;



    }

    useEffect(() => {
        if (children != null && children.length > 0) {
            children.forEach(element => {
                if (element.props.href == window.location.pathname) {
                    setExpand(true)
                }
            });
        }
    }, [])

    return (
        <>
            <Link
                to={href}
                onClick={(e) => {
                    if (children != null) {
                        e.preventDefault();
                        setExpand(!expand);
                    } else {
                        if (title == 'Posts') {
                            resetCounter()
                        }
                        if(closeSidebar){
                            closeSidebar()
                        }
                    }
                   
                }}
                className={`flex px-3 py-3 hover:text-[#CE0058] gap-3 items-center ${active ? 'text-[#CE0058]' : ''}`}>
                {icon ? icon :
                    <div className='h-[4px] w-[4px] bg-indigo-800'></div>
                }
                <div className='flex-1 text-sm'>{title}</div>

                {
                    badge==null?null: <div>
                        <div className='bg-blue-600 w-5 h-5 text-xs rounded-full text-white flex items-center justify-center'>{badge}</div>
                    </div>
                }
                {
                    children != null ? <ChevronRight size={17} className={`${expand ? 'rotate-90' : 'rotate-0'}`} /> : null
                }
            </Link>

            {
                children == null ? null :
                    expand ? <div className='ml-5'>
                        {children}
                    </div> : null
            }
        </>
    )
}
