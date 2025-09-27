import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { useSearchParams } from 'react-router'
import Pagination from '../components/Pagination'
import { Speaker } from 'lucide-react'

export default function NotificationsIndex() {

    const [notifications, setNotifications] = useState(null)

    const [searchParams, setSearchParams] = useSearchParams()
    const getNotifications = (page) => {
        console.log('getting notifications', localStorage.getItem('token'))
        axios.get(import.meta.env.VITE_BASE_URL + '/admin/notifications?page=' + page, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setNotifications(res.data.data)
        }
        )
    }

    useEffect(() => {
        getNotifications(searchParams.get('page') || 1)
    }, [searchParams])
    return (
        <div className='p-6 space-y-6 bg-base-100 min-h-screen'>
        
            {/* Page Header */}
            <div className="flex items-center  justify-between mb-4">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        <Speaker className="text-primary" size={32} />
                        Notifications Management
                    </h1>

                </div>

                <div className='flex gap-4'>


                    <div className="stats shadow">
                        <div className="stat">
                            <div className="stat-figure text-primary">
                                <Speaker size={24} />
                            </div>
                            <div className="stat-title font-bold">Total Notificaltions</div>
                            <div className="stat-value text-primary">{notifications?.totalDocs || 0}</div>
                        </div>
                    </div>
                </div>

            </div>


            <div className='rounded bg-white'>
                <table className='w-full table table-zebra'>
                    <thead className='bg-primary text-white'>
                        <tr>
                            <TableHead className='text-white'>Title</TableHead>
                            <TableHead className='text-white font-semibold'>Body</TableHead>
                            <TableHead className='text-white'>Image</TableHead>

                            <TableHead className='text-white'>Date & Time</TableHead>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            notifications && notifications.docs.map((item, index) => {
                                return <tr key={index}>
                                    <TableCell>{item.title}</TableCell>
                                    <TableCell>{item.body}</TableCell>
                                    <TableCell><img src={item.image} width={100}></img></TableCell>

                                    <TableCell>{item.createdAt}</TableCell>
                                </tr>
                            })
                        }
                    </tbody>
                </table>

                {/* {
                    notifications && notifications.docs.length == 0 ? <div className='text-center my-4 text-sm'>No notifications found</div> : null

                } */}
                {notifications && notifications.docs && notifications.docs.length > 0 && (
                    <div className="border-t border-base-300 p-4">
                        <Pagination data={notifications} />
                    </div>
                )}

            </div>
        </div>

    )
}
