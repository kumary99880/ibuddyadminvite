import React from 'react'
import { Box, Circle, Download, Grid, Home, Image, List, Menu, Percent, Plus, ShoppingBag, Speaker, Users, X } from 'lucide-react'
import SidebarLink from './SidebarLink'
import { Link } from 'react-router'
import useApp from '../contexts/AppContext'

export default function Sidebar({ mobile = false, showMobileSidebar=false, user ,onClose }) {

    const {showSidebar,toggleSidebar,closeSidebar}=useApp()

    return (
        <div className={`2xl:w-[15%] md:w-[18%] w-full bg-white shadow  left-0 top-0 bottom-0 overflow-y-auto duration-300  ${showSidebar?'translate-x-0':'-translate-x-[100%]'} md:translate-x-0  fixed isidebar z-30`}>
            <div className='text-center py-3'>
                <div className='py-4 px-4  justify-end md:hidden flex'>
                    <X size={18}
                        onClick={() => {
                           closeSidebar()
                        }}
                    />
                </div>
                <Link href="/backend" className=''>
                    <img src='/images/logo.png' className='m-auto' width={200}></img>
                </Link>


            </div>

            <div className=''>
                <SidebarLink href={'/dashboard'} title={'Dashboard'} icon={<Grid size={18}></Grid>} />

                <SidebarLink title={'Contests'} icon={<Box size={18} />}>
                    <SidebarLink href={'/contests'} title={'All Contests'} />
                    <SidebarLink href={'/contests/create'} title={'Create Contest'} />

                </SidebarLink>


                <SidebarLink title={'Notifications'} icon={<Speaker size={18} />}>
                    <SidebarLink href={'/notifications'} title={'All Notifications'} />
                    <SidebarLink href={'/notifications/create'} title={'Send Notifications'} />

                </SidebarLink>


                <SidebarLink href={'/posts'} title={'Posts'} icon={<Image size={18}></Image>} />

                <SidebarLink href={'/users'} title={'Users'} icon={<Users size={18}></Users>} />


                <SidebarLink href={'/vouchers'} title={'Manage Vouchers'} icon={<Percent size={18}></Percent>} />


                <SidebarLink title={'Events Management'} icon={<Menu size={18} />}>
                    <SidebarLink href={'/events'} title={'All Events'} />
                    <SidebarLink href={'/events/create'} title={'Event Participations'} />
                    <SidebarLink href={'/events/categories'} title={'Event Categories'} />


                </SidebarLink>

                <SidebarLink href={'/shops'} title={'Shops'} icon={<ShoppingBag size={18}></ShoppingBag>} />


                <SidebarLink href={'/link-clicks'} title={'Download Link Clicks'} icon={<Download size={18}></Download>} />

  <SidebarLink href={'/transactions'} title={'Transactions'} icon={<List size={18}></List>} />



                <SidebarLink href={'/event-orders'} title={'Event Bookings'} icon={<List size={18}></List>} />





                <SidebarLink title={'Gift Cards'} icon={<Percent size={18} />}>
                    <SidebarLink href={'/gift-card-brands'} title={'Manage Brands'} />
                    <SidebarLink href={'/gift-card-variants'} title={'Manage Gift Card Variants'} />
                    <SidebarLink href={'/gift-cards-bulk-upload'} title={'Bulk Upload Gift Cards'} />

                </SidebarLink>

                <SidebarLink href={'/spinners'} title={'Manage Spin & Win'} icon={<Circle size={18} />}>


                </SidebarLink>


                <SidebarLink title={'Advertisements'} icon={<Image size={18} />}>
                    <SidebarLink href={'/advertisements'} title={'Manage Ads'} />

            </SidebarLink>

                <SidebarLink title={'Tasks & Missions'} icon={<Percent size={18} />}>
                    <SidebarLink href={'/targets'} title={'Targets'} />
                    <SidebarLink href={'/tasks/create'} title={'Create new task'} />

                </SidebarLink>



                <SidebarLink title={'Manage Businesses'} icon={<Percent size={18} />}>
                    <SidebarLink href={'/business/categories'} title={'Business Categories'} />
                    <SidebarLink href={'/tasks/create'} title={'Create new task'} />

                </SidebarLink>


                <SidebarLink title={'Coupons'} icon={<Percent size={18} />}>
                    <SidebarLink href={'/coupons'} title={'All Coupons'} />
                    <SidebarLink href={'/coupons/create'} title={'Create new coupon'} />

                </SidebarLink>


                <SidebarLink title={'Masters'} icon={<Grid size={17} />}>

                    <SidebarLink href='/contest-categories' title={'Contest Categories'} />

                    <SidebarLink href='/slides' title={'App Slides'} />


                </SidebarLink>




            </div>
        </div>
    )
}
