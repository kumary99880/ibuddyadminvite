import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { 
  Trophy, 
  Users, 
  Eye, 
  Edit,
  Plus,
  Calendar,
  Filter,
  Search,
  User,
  Award,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp
} from 'lucide-react'
import Pagination from '../components/Pagination'
import ContestRow from './components/ContestRow'

export default function ContestIndex() {
    const [contests, setContests] = useState({})

    const [searchParams,setSearchParams] = useSearchParams()

    const [loading, setLoading] = useState(false)
    const getContests = async (page) => {
        try {
            setLoading(true)
            console.log('getting contests', localStorage.getItem('token'))
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/contests?page=' + page, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            setContests(response.data.data)
        } catch (error) {
            console.error('Error fetching contests:', error)
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        getContests( searchParams.get('page') || 1)
    }
        , [searchParams])

    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        <Trophy className="text-primary" size={32} />
                        Contest Management
                    </h1>
                    <p className="text-base-content/70 mt-1">Manage and monitor all contests</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="stats shadow">
                        <div className="stat">
                            <div className="stat-figure text-primary">
                                <Trophy size={24} />
                            </div>
                            <div className="stat-title">Total Contests</div>
                            <div className="stat-value text-primary">{contests?.totalDocs || 0}</div>
                        </div>
                    </div>
                    <Link to="/contests/create" className="btn btn-primary">
                        <Plus size={16} />
                        Create Contest
                    </Link>
                </div>
            </div>

            {/* Contests Table Card */}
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
                                            <th className="font-semibold">Contest</th>
                                            <th className="font-semibold">Participants</th>
                                            <th className="font-semibold">Type & Status</th>
                                            <th className="font-semibold">Timeline</th>
                                            <th className="font-semibold">Settings</th>
                                            <th className="font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {contests?.docs?.map((item, index) => (
                                            <tr key={item._id} className="hover">
                                                {/* Contest Info */}
                                                <td>
                                                    <div className="flex items-center gap-4">
                                                        <div className="avatar">
                                                            <div className="mask mask-squircle w-16 h-16">
                                                                <img src={item.fimage} alt={item.title} className="object-cover" />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-lg">{item.title}</div>
                                                            <div className="text-sm text-base-content/70">
                                                                {item.category?.title}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Participants */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <Users size={16} className="text-info" />
                                                        <span className="font-bold text-info">{item.no_of_posts || 0}</span>
                                                        <span className="text-sm text-base-content/70">posts</span>
                                                    </div>
                                                </td>

                                                {/* Type & Status */}
                                                <td>
                                                    <div className="flex items-center gap-1 w-auto">
                                                        <div className={`badge ${item.type === 'free' ? 'badge-success' : 'badge-info'}`}>
                                                            {item.type?.toUpperCase()}
                                                        </div>
                                                        <div className={`badge badge-outline ${item.status === 1 ? 'badge-success' : 'badge-error'}`}>
                                                            {item.status === 1 ? (
                                                                <>
                                                                    <CheckCircle size={12} className="mr-1" />
                                                                    Enabled
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <XCircle size={12} className="mr-1" />
                                                                    Disabled
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Timeline */}
                                                <td>
                                                    <div className="space-y-2">
                                                        <div className={`badge ${item.is_over === 1 ? 'badge-error' : 'badge-success'}`}>
                                                            {item.is_over === 1 ? (
                                                                <>
                                                                    <Clock size={12} className="mr-1" />
                                                                    Over
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <TrendingUp size={12} className="mr-1" />
                                                                    Live
                                                                </>
                                                            )}
                                                        </div>
                                                        <div className="text-xs text-base-content/70">
                                                            Created: {item.fcreatedAt}
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Settings */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm text-base-content/70">Voting:</span>
                                                        <input 
                                                            type="checkbox" 
                                                            className="toggle toggle-primary toggle-sm" 
                                                            defaultChecked={item.voting_enabled}
                                                            
                                                        />
                                                    </div>
                                                </td>

                                                {/* Actions */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <Link 
                                                            to={`/contests/${item._id}`}
                                                            className="btn btn-ghost btn-sm text-info hover:bg-info hover:text-info-content"
                                                        >
                                                            <Eye size={14} />
                                                        </Link>
                                                        <Link 
                                                            to={`/contests/${item._id}/edit`}
                                                            className="btn btn-ghost btn-sm text-warning hover:bg-warning hover:text-warning-content"
                                                        >
                                                            <Edit size={14} />
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Empty State */}
                            {contests?.docs?.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <Trophy size={48} className="text-base-content/30 mb-4" />
                                    <h3 className="text-lg font-semibold text-base-content/70">No contests found</h3>
                                    <p className="text-base-content/50 mb-4">Get started by creating your first contest</p>
                                    <Link to="/contests/create" className="btn btn-primary">
                                        <Plus size={16} />
                                        Create Contest
                                    </Link>
                                </div>
                            )}

                            {/* Pagination */}
                            {contests && contests.docs && contests.docs.length > 0 && (
                                <div className="border-t border-base-300 p-4">
                                    <Pagination data={contests} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
