import React from 'react'
import { Box, Circle, Download, Grid, Home, Image, List, Menu, Percent, Plus, ShoppingBag, Speaker, Users, X, ChevronRight, Ticket, TicketCheck, Proportions, ClipboardList, CreditCard } from 'lucide-react'
import SidebarLink from './SidebarLink'
import { Link } from 'react-router'
import useApp from '../contexts/AppContext'

export default function Sidebar({ mobile = false, showMobileSidebar=false, user ,onClose }) {
    const {showSidebar,toggleSidebar,closeSidebar}=useApp()

    return (
        <div className={`left-0 top-0 bottom-0 h-screen fixed w-[18%] 2xl:w-[15%] z-40 block md:block`}>
            <aside className="h-full bg-base-200 shadow-xl flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-base-300">
                    <Link to="/dashboard" className="flex items-center space-x-2">
                        <img src='/images/logo.png' alt="Logo" className='h-8 w-auto' />
                    </Link>
                    <button 
                        className="btn btn-ghost btn-sm md:hidden"
                        onClick={closeSidebar}
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Navigation Menu */}
                <div className="p-4 px-2 overflow-y-auto flex-1">
                    <ul className="menu w-full">
                        {/* Dashboard */}
                        <li>
                            <Link to="/dashboard" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <Grid size={18} />
                                <span>Dashboard</span>
                            </Link>
                        </li>

                        {/* Contests */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Box size={18} />
                                    <span className='flex-1'>Contests</span>
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/contests" className="block p-2 rounded hover:bg-base-300 transition-colors">All Contests</Link></li>
                                    <li><Link to="/contests/create" className="block p-2 rounded hover:bg-base-300 transition-colors">Create Contest</Link></li>
                                </ul>
                            </details>
                        </li>

                        {/* Notifications */}
                        <li>
                            <details className="group">
                                <summary className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Speaker size={18} />
                                    <span className='flex-1'>Notifications</span>
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/notifications" className="block p-2 rounded hover:bg-base-300 transition-colors">All Notifications</Link></li>
                                    <li><Link to="/notifications/create" className="block p-2 rounded hover:bg-base-300 transition-colors">Send Notifications</Link></li>
                                </ul>
                            </details>
                        </li>

                        {/* Posts */}
                        <li>
                            <Link to="/posts" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <Image size={18} />
                                <span>Posts</span>
                            </Link>
                        </li>

                        {/* Users */}
                        <li>
                            <Link to="/users" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <Users size={18} />
                                <span>Users</span>
                            </Link>
                        </li>

                        {/* Vouchers */}
                        <li>
                            <Link to="/vouchers" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <TicketCheck size={18} />
                                
                                <span>Manage Vouchers</span>
                            </Link>
                        </li>

                        {/* Events Management */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Menu size={18} />
                                    <span className='flex-1'>Events Management</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/events" className="block p-2 rounded hover:bg-base-300 transition-colors">All Events</Link></li>
                                    <li><Link to="/events/create" className="block p-2 rounded hover:bg-base-300 transition-colors">Event Participations</Link></li>
                                    <li><Link to="/events/categories" className="block p-2 rounded hover:bg-base-300 transition-colors">Event Categories</Link></li>
                                </ul>
                            </details>
                        </li>

                          {/* Events Ticket */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Ticket size={18} />
                                    <span className='flex-1'>Events Tickets</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/tickets" className="block p-2 rounded hover:bg-base-300 transition-colors">All Tickets</Link></li>

                                </ul>
                            </details>
                        </li>



                          <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Proportions size={18} />
                                   
                                    <span className='flex-1'>Reports</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/users-report" className="block p-2 rounded hover:bg-base-300 transition-colors">Users Report</Link></li>
                                   
                                </ul>
                            </details>
                        </li>

                        {/* Shops */}

                        {/* <li>
                            <Link to="/shops" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <ShoppingBag size={18} />
                                <span>Shops</span>
                            </Link>
                        </li> */}

                        {/* Download Link Clicks */}
                        
                        <li>
                            <Link to="/link-clicks" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <Download size={18} />
                                <span>Download Link Clicks</span>
                            </Link>
                        </li>

                        {/* Transactions */}
                        <li>
                            <Link to="/transactions" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <CreditCard size={18} />
                               
                                <span>Transactions</span>
                            </Link>
                        </li>

                        {/* Event Bookings */}
                        {/* <li>
                            <Link to="/event-orders" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <List size={18} />
                                <span>Event Bookings</span>
                            </Link>
                        </li> */}

                        {/* Gift Cards */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Percent size={18} />
                                    <span className='flex-1'>Gift Cards</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/gift-card-brands" className="block p-2 rounded hover:bg-base-300 transition-colors">Manage Brands</Link></li>
                                    <li><Link to="/gift-card-variants" className="block p-2 rounded hover:bg-base-300 transition-colors">Manage Gift Card Variants</Link></li>
                                    <li><Link to="/gift-cards-bulk-upload" className="block p-2 rounded hover:bg-base-300 transition-colors">Bulk Upload Gift Cards</Link></li>
                                </ul>
                            </details>
                        </li>

                        {/* Spin & Win */}
                        <li>
                            <Link to="/spinners" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all">
                                <Circle size={18} />
                                <span>Manage Spin & Win</span>
                            </Link>
                        </li>

                        {/* Advertisements */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Image size={18} />
                                    <span className='flex-1'>Advertisements</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/advertisements" className="block p-2 rounded hover:bg-base-300 transition-colors">Manage Ads</Link></li>
                                </ul>
                            </details>
                        </li>

                        {/* Tasks & Missions */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <ClipboardList size={18} />
                                
                                    <span className='flex-1'>Tasks & Missions</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/targets" className="block p-2 rounded hover:bg-base-300 transition-colors">Targets</Link></li>
                                  
                                </ul>
                            </details>
                        </li>

                        {/* Manage Businesses */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Percent size={18} />
                                    <span className='flex-1'>Manage Businesses</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/businesses" className="block p-2 rounded hover:bg-base-300 transition-colors">All Businesses</Link></li>
                                    <li><Link to="/business/categories" className="block p-2 rounded hover:bg-base-300 transition-colors">Business Categories</Link></li>
                                    <li><Link to="/tasks/create" className="block p-2 rounded hover:bg-base-300 transition-colors">Create new task</Link></li>
                                </ul>
                            </details>
                        </li>

                        {/* Coupons */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Percent size={18} />
                                    <span className='flex-1'>Coupons</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/coupons" className="block p-2 rounded hover:bg-base-300 transition-colors">All Coupons</Link></li>
                                    <li><Link to="/coupons/create" className="block p-2 rounded hover:bg-base-300 transition-colors">Create new coupon</Link></li>
                                </ul>
                            </details>
                        </li>

                        {/* Masters */}
                        <li>
                            <details className="group">
                                <summary className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary hover:text-primary-content transition-all cursor-pointer">
                                    <Grid size={17} />
                                    <span className='flex-1'>Masters</span>
                                    
                                </summary>
                                <ul className="ml-8 mt-2 space-y-1">
                                    <li><Link to="/contest-categories" className="block p-2 rounded hover:bg-base-300 transition-colors">Contest Categories</Link></li>
                                    <li><Link to="/slides" className="block p-2 rounded hover:bg-base-300 transition-colors">App Slides</Link></li>
                                </ul>
                            </details>
                        </li>
                    </ul>
                </div>
            </aside>
        </div>
    )
}
