import React from 'react'
import TableHead from '../components/TableHead'
import { Link, useNavigate, useSearchParams } from 'react-router'
import Modal from '../components/Modal'

import PrimaryButton from '../components/PrimaryButton'
import axios from 'axios'
import { Calendar, Download, Eye, Filter, Search, SquarePen } from 'lucide-react'
import TableCell from '../components/TableCell'
import Pagination from '../components/Pagination'
import { useForm } from 'react-hook-form'


export default function DownloadLinkIndex() {

    const [downloads, setDownloads] = React.useState(null)


    const [loading, setLoading] = React.useState(false)
    const navigate = useNavigate()

    const [searchParams, setSearchParams] = useSearchParams()


    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            period: 'All',
            from: '',
            to: '',

        }
    })

    const getDownloadsLink = async () => {
        try {
            setLoading(true)
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/download-link-clicks', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                },
                params: Object.fromEntries(searchParams)
            })
            const jsonRes = response.data

            if (jsonRes.success) {
                setDownloads(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    React.useEffect(() => {
        getDownloadsLink()
    }, [searchParams])


    const onSubmit = async (data) => {

        const newParams = new URLSearchParams(searchParams)

        newParams.set('page', 1)
        newParams.set('period', data.period)
        newParams.set('from', data.from)
        newParams.set('to', data.to)

        setSearchParams(newParams)
    }

    return (

        <div className='p-6 space-y-6 bg-base-100 min-h-screen'>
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
                            <div className="stat-title">Total Download Link</div>
                            <div className="stat-value text-primary">{downloads?.totalDocs || 0}</div>
                        </div>
                    </div>
                </div>

            </div>


            {/* Filters Card */}
            <div className="card bg-base-200">
                <div className="card-body">
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className='flex gap-4 items-center'>
                            <Filter className="text-primary" size={20} />
                            <h2 className="card-title">Filter </h2>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Date Period */}
                            <div className="form-control ">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Calendar size={16} />
                                        Date Period
                                    </span>
                                </label>
                                <select className="select select-bordered w-full" {...register('period')}>
                                    <option value="All">All Time</option>
                                    <option value="Today">Today</option>
                                    <option value="Custom">Custom Range</option>
                                </select>

                                {watch('period') === 'Custom' && (
                                    <div className="grid grid-cols-2 gap-2 mt-3">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text text-sm">From</span>
                                            </label>
                                            <input type="date" className="input input-bordered input-sm" {...register('from')} />
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text text-sm">To</span>
                                            </label>
                                            <input type="date" className="input input-bordered input-sm" {...register('to')} />
                                        </div>
                                    </div>
                                )}
                            </div>


                            <div className="flex justify-start mt-6">
                                <button type="submit" className="btn btn-primary">
                                    <Search size={16} />
                                    Apply Filters
                                </button>
                            </div>

                        </div>


                    </form>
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


                        </tr>
                    </thead>

                    <tbody>
                        {downloads?.docs.length > 0 ? (
                            downloads?.docs.map((item, index) => (
                                <tr key={index}>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>
                                        <h4 className="font-semibold">{item.source}</h4>
                                    </TableCell>
                                    <TableCell>{item.ipAddress}</TableCell>
                                    <TableCell>{item.fbclid}</TableCell>
                                    <TableCell>{item.createdAt}</TableCell>
                                </tr>
                            )) 
                        ) : (
                            <tr>
                                <td colSpan={5}>
                                    <div className="flex flex-col items-center justify-center py-12 text-center">
                                        {/* <Image size={48} className="text-base-content/30 mb-4" /> */}
                                        <h3 className="text-lg font-semibold text-base-content/70">
                                            No found download clicks data
                                        </h3>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

                {/* Pagination */}
                {downloads && downloads.docs && downloads.docs.length > 0 && (
                    <div className="border-t border-base-300 p-4">
                        <Pagination data={downloads} />
                    </div>
                )}

            </div>

        </div>

    )
}
