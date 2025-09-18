import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { useSearchParams, Link } from 'react-router'
import Pagination from '../components/Pagination'
import { useForm } from 'react-hook-form'
import InputLabel from '../components/InputLabel'
import Select from '../components/Select'
import TextBox from '../components/TextBox'
import PrimaryButton from '../components/PrimaryButton'
import {
    CreditCard,
    Search,
    Calendar,
    Filter,
    User,
    DollarSign,
    Eye,
    Trophy,
    FileText,
    Phone,
    ExternalLink,
    Download
} from 'lucide-react'

export default function TransactionsIndex() {

    const statuses = ['all', 'Pending', 'success', 'failure']

    const [transactions, setTransactions] = useState(null)
    const [loading, setLoading] = useState(true)

    const [searchParams, setSearchParams] = useSearchParams()
    const getTransactions = (page) => {
        console.log('getting transactions', localStorage.getItem('token'))
        setLoading(true)
        var url = import.meta.env.VITE_BASE_URL + '/admin/transactions'
        url += '?' + searchParams.toString()

        axios.get(url, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setTransactions(res.data.data)
        }).catch(error => {
            console.error('Error fetching transactions:', error)
        }).finally(() => {
            setLoading(false)
        })
    }

    useEffect(() => {
        getTransactions(searchParams.get('page') || 1)
    }, [searchParams])


    console.log(searchParams.get('q'))


    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            period: searchParams.get('period') || 'All',
            from: searchParams.get('from') || '',
            to: searchParams.get('to') || '',
            search: searchParams.get('q') || '',
            status: searchParams.get('status') || 'all'
        }
    })


    const onSubmit = async (data) => {
        searchParams.set('page', 1)
        searchParams.set('period', data.period)
        searchParams.set('from', data.from)
        searchParams.set('to', data.to)
        searchParams.set('q', data.search)
        searchParams.set('status', data.status)

        setSearchParams(searchParams)
    }



    const handleDownload = async () => {
        const confirmDownload = window.confirm("Are you sure you want to download Transitions?");
        if (!confirmDownload) return;

        try {
            // ✅ Get filters from URL
            const period = searchParams.get("period") || "All";
            const from = searchParams.get("from") || "";
            const to = searchParams.get("to") || "";
            const q = searchParams.get("q") || "";
            const status = searchParams.get("status") || "";

            // ✅ Build query
            const queryParams = new URLSearchParams();
            if (period && period !== "All") queryParams.append("period", period);
            if (from) queryParams.append("from", from);
            if (to) queryParams.append("to", to);
            if (q) queryParams.append("q", q);
            if (status) queryParams.append("status", status);
          

            // ✅ API call
            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/transactions-download?${queryParams.toString()}`,
                {
                    headers: { Authorization: "Bearer " + localStorage.getItem("token") },
                    responseType: "blob", // important for excel
                }
            );

            // ✅ Handle JSON error disguised as blob
            const contentType = response.headers["content-type"];
            if (contentType && contentType.includes("application/json")) {
                const text = await response.data.text();
                const errorJson = JSON.parse(text);
                toast.error(errorJson.message || "Download failed");
                return;
            }

            // ✅ Trigger file download
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "transitions.xlsx");
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            toast.success("Transitions downloaded successfully ✅");
        } catch (error) {
            console.error("Error downloading users:", error);
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };


    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        <CreditCard className="text-primary" size={32} />
                        Transactions Management
                    </h1>
                    <p className="text-base-content/70 mt-1">Monitor and manage all transactions</p>
                </div>
                <div className='flex gap-4'>
                    <button
                        onClick={handleDownload}
                        className="btn  btn-primary"
                    >
                        <Download size={16} /> Download
                    </button>

                    <div className="stats shadow">
                    <div className="stat">
                        <div className="stat-figure text-primary">
                            <CreditCard size={24} />
                        </div>
                        <div className="stat-title">Total Transactions</div>
                        <div className="stat-value text-primary">{transactions?.totalDocs || 0}</div>
                    </div>
                </div>
                </div>
                
            </div>

            {/* Filters Card */}
            <div className="card bg-base-200 shadow-lg">
                <div className="card-body">
                    <div className="flex items-center gap-3 mb-4">
                        <Filter className="text-primary" size={20} />
                        <h2 className="card-title">Filter Transactions</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Date Period */}
                            <div className="form-control">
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

                            {/* Status */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Status</span>
                                </label>
                                <select className="select select-bordered w-full" {...register('status')}>
                                    {statuses.map((status, index) => (
                                        <option key={index} value={status}>
                                            {status.charAt(0).toUpperCase() + status.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Search */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Search size={16} />
                                        Search
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search with txn id or MIH Pay ID"
                                    className="input input-bordered w-full"
                                    {...register('search')}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button type="submit" className="btn btn-primary">
                                <Search size={16} />
                                Apply Filters
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            {/* Transactions Table Card */}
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
                                            <th className="font-semibold">Transaction</th>
                                            <th className="font-semibold">User Info</th>
                                            <th className="font-semibold">Amount</th>
                                            <th className="font-semibold">Event Ticket</th>

                                            <th className="font-semibold">Related Contest</th>
                                            <th className="font-semibold">Payment Info</th>
                                            <th className="font-semibold">Status</th>
                                            <th className="font-semibold">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {transactions?.docs?.map((item, index) => (
                                            <tr key={index} className="hover">
                                                {/* Transaction ID */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <CreditCard size={16} className="text-primary" />
                                                        <code className="bg-base-300 px-2 py-1 rounded text-sm">
                                                            {item.txn_id}
                                                        </code>
                                                    </div>
                                                </td>

                                                {/* User Info */}
                                                <td>
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-2">
                                                            <User size={14} className="text-info" />
                                                            <span className="font-medium">{item.user?.name}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Phone size={14} className="text-gray-500" />
                                                            <span className="text-sm text-base-content/70">{item.user?.phone}</span>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Amount */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <DollarSign size={16} className="text-success" />
                                                        <span className="font-bold text-success">Rs.{item.amount}</span>
                                                    </div>
                                                </td>


                                                {/* event ticket */}
                                                <td>
                                                    <div className="space-y-1">
                                                        {item.eventTicket && (
                                                            <div className="flex items-center gap-2">
                                                                <Trophy size={14} className="text-warning" />
                                                                <Link
                                                                    to={`/contests/${item.eventTicket._id}`}
                                                                    className="link link-warning text-sm flex items-center gap-1"
                                                                >
                                                                    {item.eventTicket._id}
                                                                    <ExternalLink size={10} />
                                                                </Link>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>

                                                {/* Related Content */}
                                                <td>
                                                    <div className="space-y-1">
                                                        {item.contest && (
                                                            <div className="flex items-center gap-2">
                                                                <Trophy size={14} className="text-warning" />
                                                                <Link
                                                                    to={`/contests/${item.contest._id}`}
                                                                    className="link link-warning text-sm flex items-center gap-1"
                                                                >
                                                                    {item.contest.title}
                                                                    <ExternalLink size={10} />
                                                                </Link>
                                                            </div>
                                                        )}
                                                        {item.post && (
                                                            <div className="flex items-center gap-2">
                                                                <FileText size={14} className="text-info" />
                                                                <Link
                                                                    to={`/posts/${item.post._id}`}
                                                                    className="link link-info text-sm flex items-center gap-1"
                                                                >
                                                                    {item.post.desc?.substring(0, 30)}...
                                                                    <ExternalLink size={10} />
                                                                </Link>
                                                            </div>
                                                        )}
                                                        {!item.contest && !item.post && (
                                                            <span className="text-sm text-base-content/50">No related content</span>
                                                        )}
                                                    </div>
                                                </td>

                                                {/* Payment Info */}
                                                <td>
                                                    <div className="text-sm">
                                                        <div className="text-base-content/70">MIH Pay ID:</div>
                                                        <code className="bg-base-300 px-1 py-0.5 rounded text-xs">
                                                            {item.mihpayid || 'N/A'}
                                                        </code>
                                                    </div>
                                                </td>

                                                {/* Status */}
                                                <td>
                                                    <div className={`badge ${item.status === 'Pending' ? 'badge-warning' :
                                                            item.status === 'success' ? 'badge-success' :
                                                                'badge-error'
                                                        }`}>
                                                        {item.status}
                                                    </div>
                                                </td>

                                                {/* Date */}
                                                <td>
                                                    <div className="text-sm">
                                                        {item.fcreatedAt || new Date(item.createdAt).toLocaleDateString()}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Empty State */}
                            {transactions?.docs?.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <CreditCard size={48} className="text-base-content/30 mb-4" />
                                    <h3 className="text-lg font-semibold text-base-content/70">No transactions found</h3>
                                    <p className="text-base-content/50">Try adjusting your search criteria</p>
                                </div>
                            )}

                            {/* Pagination */}
                            {transactions && transactions.docs.length > 0 && (
                                <div className="border-t border-base-300 p-4">
                                    <Pagination data={transactions} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
