import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router'
import {
    Building2,
    Users,
    Eye,
    Edit,
    Plus,
    Calendar,
    Filter,
    Search,
    User,
    Mail,
    Phone,
    MapPin,
    CheckCircle,
    XCircle,
    FileText,
    Tag
} from 'lucide-react'
import Pagination from '../components/Pagination'

export default function BusinessIndex() {
    const [businesses, setBusinesses] = useState({})
    const [loading, setLoading] = useState(true)
    const [searchParams, setSearchParams] = useSearchParams()

    useEffect(() => {
        fetchBusinesses()
    }, [searchParams])

    // Function to fetch businesses
    const fetchBusinesses = async () => {
        try {
            setLoading(true)
            const page = searchParams.get('page') || 1
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/businesses?page=${page}`, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                setBusinesses(jsonRes.data)
            }
        } catch (error) {
            console.error('Error fetching businesses:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        <Building2 className="text-primary" size={32} />
                        Business Management
                    </h1>
                    <p className="text-base-content/70 mt-1">Manage and monitor all registered businesses</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="stats shadow">
                        <div className="stat">
                            <div className="stat-figure text-primary">
                                <Building2 size={24} />
                            </div>
                            <div className="stat-title">Total Businesses</div>
                            <div className="stat-value text-primary">{businesses?.totalDocs || 0}</div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Businesses Table Card */}
            <div className="card bg-base-200 shadow-lg">
                <div className="card-body p-0">
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="table table-zebra">
                                    <thead className="bg-primary text-primary-content">
                                        <tr>
                                            <th className="font-semibold">Business Details</th>
                                            <th className="font-semibold">Owner Info</th>
                                            <th className="font-semibold">Category</th>
                                            <th className="font-semibold">Contact</th>
                                            <th className="font-semibold">GST</th>
                                            <th className="font-semibold">Status</th>
                                            <th className="font-semibold">Registered</th>
                                            {/* <th className="font-semibold">Actions</th> */}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {businesses?.docs?.map((business, index) => (
                                            <tr key={business.id || index} className="hover">
                                                {/* Business Details */}
                                                <td>
                                                    <div className="flex items-center gap-3">
                                                        <div className=" flex items-center justify-center">
                                                            <div className="bg-primary/10 text-primary flex items-center justify-center rounded-full w-12 h-12">
                                                                <Building2 size={20} />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold">{business.name}</div>
                                                            <div className="text-sm text-base-content/70 flex items-center gap-1">
                                                                <MapPin size={12} />
                                                                {business.address}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Owner Info */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <User size={16} className="text-info" />
                                                        <div>
                                                            <div className="font-medium">{business.user?.name}</div>
                                                            <div className="text-xs text-base-content/70">
                                                                @{business.user?.username}
                                                            </div>
                                                            <div className="text-xs text-base-content/70">
                                                                {business.user?.age} years, {business.user?.gender}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Category */}
                                                <td>
                                                    <div className="flex flex-wrap items-center gap-2 w-auto">
                                                        <Tag size={16} className="text-warning flex-shrink-0" />
                                                        <div className="flex-1 min-w-0">
                                                            <div className="badge badge-outline h-auto px-1 truncate w-auto text-ellipsis overflow-hidden">
                                                                {business.businessCategory?.title}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Contact */}
                                                <td>
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <Mail size={12} className="text-info" />
                                                            <span>{business.email}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <Phone size={12} className="text-success" />
                                                            <span>{business.user?.phone}</span>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* GST */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <FileText size={16} className="text-secondary" />
                                                        <code className="bg-base-300 px-2 py-1 rounded text-xs">
                                                            {business.gst || 'N/A'}
                                                        </code>
                                                    </div>
                                                </td>

                                                {/* Status */}
                                                <td>
                                                    <div className={`badge ${business.status === 1 ? 'badge-success' : 'badge-error'}`}>
                                                        {business.status === 1 ? (
                                                            <>
                                                                <CheckCircle size={12} className="mr-1" />
                                                                Active
                                                            </>
                                                        ) : (
                                                            <>
                                                                <XCircle size={12} className="mr-1" />
                                                                Inactive
                                                            </>
                                                        )}
                                                    </div>
                                                </td>

                                                {/* Registered Date */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={12} className="text-gray-500" />
                                                        <span className="text-sm">
                                                            {new Date(business.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </td>

                                                {/* Actions */}
                                                {/* <td>
                                                    <div className="flex items-center gap-2">
                                                        <Link 
                                                            to={`/businesses/${business.id}`}
                                                            className="btn btn-ghost btn-sm text-info hover:bg-info hover:text-info-content"
                                                        >
                                                            <Eye size={14} />
                                                        </Link>
                                                        <Link 
                                                            to={`/businesses/${business.id}/edit`}
                                                            className="btn btn-ghost btn-sm text-warning hover:bg-warning hover:text-warning-content"
                                                        >
                                                            <Edit size={14} />
                                                        </Link>
                                                    </div>
                                                </td> */}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Empty State */}
                            {businesses?.docs?.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <Building2 size={48} className="text-base-content/30 mb-4" />
                                    <h3 className="text-lg font-semibold text-base-content/70">No businesses found</h3>
                                    <p className="text-base-content/50 mb-4">Businesses will appear here when they register</p>
                                    <Link to="/businesses/create" className="btn btn-primary">
                                        <Plus size={16} />
                                        Add Business
                                    </Link>
                                </div>
                            )}

                            {/* Pagination */}
                            {businesses && businesses.docs && businesses.docs.length > 0 && (
                                <div className="border-t border-base-300 p-4">
                                    <Pagination data={businesses} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
