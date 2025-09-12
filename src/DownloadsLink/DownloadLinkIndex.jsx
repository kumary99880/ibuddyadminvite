import React from 'react'
import TableHead from '../components/TableHead'
import { Link, useNavigate, useSearchParams } from 'react-router'
import Modal from '../components/Modal'

import PrimaryButton from '../components/PrimaryButton'
import axios from 'axios'
import { Download, Eye, SquarePen } from 'lucide-react'
import TableCell from '../components/TableCell'
import Pagination from '../components/Pagination'


export default function DownloadLinkIndex() {

    const [downloads, setDownloads] = React.useState(null)


    const [loading, setLoading] = React.useState(false)
    const navigate = useNavigate()

    const [searchParmas, setSearchParmas] = useSearchParams()

    const getDownloadsLink = async (page) => {
        try {
            setLoading(true)
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/download-link?page=' + page, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log('downloads', jsonRes)
            if (jsonRes.success) {
                setDownloads(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    React.useEffect(() => {
        getDownloadsLink(searchParmas.get('page') || 1)
    }
        , [searchParmas])

    return (

        <>
            {/* Page Header */}
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        {/* <Users className="text-primary" size={32} /> */}
                        Downloas Links Management
                    </h1>
                
                </div>
                <div>

                </div>
                <div className='flex  gap-4'>
                 

                    <div className="stats shadow">
                        <div className="stat">
                            <div className="stat-figure text-primary">
                                {/* <Users size={24} /> */}
                            </div>
                            <div className="stat-title">Total Users</div>
                            <div className="stat-value text-primary">{downloads?.totalDocs || 0}</div>
                        </div>
                    </div>
                </div>

            </div>



            <div className='bg-white rounded'>
                <table className="table table-zebra">
                    <thead className="bg-primary text-primary-content ">
                        <tr>
                            <TableHead className='font-semibold text-white'>#</TableHead>
                            <TableHead className='font-semibold text-white'>Source</TableHead>
                            <TableHead className='font-semibold text-white'>Ip Address</TableHead>
                            <TableHead className='font-semibold text-white'>fbclid</TableHead>
                            <TableHead className='font-semibold text-white'>Created At</TableHead>

                            <TableHead className='font-semibold text-white'>Action</TableHead>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            downloads?.docs.map((item, index) => {
                                return <tr>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>
                                        <div className='flex gap-3'>
                                            <img className='rounded h-16 w-16' src={item.image}></img>
                                            <div>
                                                <h4 className='font-semibold'>  {item.title}</h4>
                                                <div className='text-sm'>{item.event_category?.title}</div>
                                            </div>
                                        </div>
                                    </TableCell>

                                    <TableCell>
                                        {item.user?.name}
                                    </TableCell>



                                    <TableCell>{item.createdAt}</TableCell>

                                    <TableCell>
                                        <Link href={'/admin/event-intrests?event_id=' + item.id} className='text-blue-600 font-semibold'>
                                            {item.no_of_interests}
                                        </Link>
                                    </TableCell>


                                    <TableCell>
                                        <div className='flex justify-start'>
                                            {item.status == 'Under Review' ?
                                                <div className='bg-warning  flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-lg text-white text-xs'>{item.status}</div>
                                                : item.status == 'Approved' ?
                                                    <div className='bg-green-700 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-lg text-white text-xs'>{item.status}</div>
                                                    :
                                                    <div className='bg-red-700 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-lg text-white text-xs'>{item.status}</div>}

                                        </div>
                                    </TableCell>



                                    <TableCell>
                                        <div className='flex items-center gap-4'>

                                            <Link
                                                to={`/downloads/${item._id}`}
                                                title="View"
                                                className="btn btn-ghost btn-sm text-info hover:bg-info hover:text-info-content"
                                            >
                                                <Eye size={15}></Eye>
                                            </Link>

                                            <span
                                                title="Edit"
                                                className="btn btn-ghost btn-sm text-warning hover:bg-warning hover:text-warning-content"

                                                onClick={() => navigate(`/downloads/${item._id}/edit`)}
                                            >
                                                <SquarePen size={15} />
                                            </span>

                                        </div>



                                    </TableCell>
                                </tr>
                            })
                        }
                    </tbody>
                </table>

                {/* Pagination */}
                {downloads && downloads.docs && downloads.docs.length > 0 && (
                    <div className="border-t border-base-300 p-4">
                        <Pagination data={downloads} />
                    </div>
                )}

            </div>

        </>

    )
}
