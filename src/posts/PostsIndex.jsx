import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
    Eye,
    Image,
    Heart,
    ThumbsDown,
    User,
    Trophy,
    TrendingUp,
    Calendar,
    ExternalLink,
    Activity,
    MessageCircle,
    Search,
    Filter,
    Download,
    Blocks,
    ArrowUpDown
} from 'lucide-react'
import Pagination from '../components/Pagination'
import { useForm } from 'react-hook-form'





export default function PostsIndex() {

    const [posts, setPosts] = useState([])

    const [loading, setLoading] = useState(false)

    const [searchParams, setSearchParams] = useSearchParams()



    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            period: 'All',
            from: '',
            to: '',
            blocked: 'All',
            sortByReports: 'default',

        }
    })

    const getPosts = async (page) => {
        try {
            setLoading(true)
            var url = `${import.meta.env.VITE_BASE_URL}/admin/posts?page=${page}`
            url += '&' + searchParams.toString()
            const res = await axios.get(url, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = res.data
            console.log(jsonRes.data)
            setPosts(jsonRes.data)
        } catch (error) {
            alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPosts(searchParams.get('page') || 1)
    }, [searchParams])



    const onSubmit = async (data) => {

        searchParams.set('page', 1)
        searchParams.set('period', data.period)
        searchParams.set('from', data.from)
        searchParams.set('to', data.to)
        searchParams.set('search', data.search)
        searchParams.set('blocked', data.blocked)
        searchParams.set('sortByReports', data.sortByReports)

      


        setSearchParams(searchParams)
    }


    const handleDownload = async () => {
        const confirmDownload = window.confirm("Are you sure you want to download Post?");
        if (!confirmDownload) return;

        try {
            // ✅ Get filters from URL
            const period = searchParams.get("period") || "All";
            const from = searchParams.get("from") || "";
            const to = searchParams.get("to") || "";
            const search = searchParams.get("search") || "";


            // ✅ Build query
            const queryParams = new URLSearchParams();
            if (period && period !== "All") queryParams.append("period", period);
            if (from) queryParams.append("from", from);
            if (to) queryParams.append("to", to);
            if (search) queryParams.append("search", search);


            // ✅ API call
            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/posts-download?${queryParams.toString()}`,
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
            link.setAttribute("download", "Post.xlsx");
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            toast.success("Post downloaded successfully ✅");
        } catch (error) {
            console.error("Error downloading post:", error);
            toast.error(error.response?.data?.message || "Something went wrong");
        }
    };


    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        <Image className="text-primary" size={32} />
                        Posts Management
                    </h1>
                    <p className="text-base-content/70 mt-1">Monitor and manage all user posts</p>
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
                                <Image size={24} />
                            </div>
                            <div className="stat-title">Total Posts</div>
                            <div className="stat-value text-primary">{posts?.totalDocs || 0}</div>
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
                            <h2 className="card-title">Filter Posts</h2>
                        </div>



                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 ">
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

                            {/* Search */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Search size={16} />
                                        Search Posts
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search with post Content"
                                    className="input input-bordered w-full"
                                    {...register('search')}
                                />
                            </div>

                            <div className='form-control'>
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Blocks size={16} />
                                        Blocked/Unblocked
                                    </span>
                                </label>
                                <select className="select select-bordered w-full" {...register('blocked')}>
                                    <option value="All">All </option>
                                    <option value="true">Blocked</option>
                                    <option value="false">Unblocked</option>
                                </select>
                            </div>



                            {/* Sort by Reports (High → Low / Low → High) */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <ArrowUpDown size={16} />
                                        Sort by Reports
                                    </span>
                                </label>
                                <select className="select select-bordered w-full" {...register('sortByReports')}>
                                    <option value="default">Default</option>
                                    <option value="highToLow">High to Low</option>
                                    <option value="lowToHigh">Low to High</option>
                                </select>
                            </div>

                        </div>
                        {/* Apply Filters */}
                        <div className="flex justify-end w-full mt-6">
                            <button type="submit" className="btn  btn-primary">
                                <Search size={16} />
                                Apply Filters
                            </button>
                        </div>




                    </form>
                </div>
            </div>

            {/* Posts Table Card */}
            <div className="card bg-base-200 shadow-lg">
                <div className="card-body p-0">
                    {loading ? (
                        <div className="flex items-center gap-4 justify-center py-12">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                            <h1 className='font-bold text-gray-500'>Loading...</h1>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="table table-zebra">
                                    <thead className="bg-primary text-primary-content">
                                        <tr>
                                            <th className="font-semibold">Post Content</th>
                                            <th className="font-semibold">Author</th>
                                            <th className="font-semibold">Contest</th>
                                            <th className="font-semibold">Engagement</th>
                                            <th className="font-semibold">Status</th>
                                            <th className="font-semibold">Blocked</th>
                                            <th className="font-semibold">Post Reports</th>
                                            <th className="font-semibold">Trending</th>
                                            <th className="font-semibold">Published</th>
                                            <th className="font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {posts?.docs?.map((item, index) => (
                                            <tr key={item._id || index} className="hover">
                                                {/* Post Content */}
                                                <td>
                                                    <div className="flex items-start gap-4">
                                                        <div className="avatar">
                                                            <div className="mask mask-squircle w-16 h-16">
                                                                {item.image && (
                                                                    <img src={item.image} alt="Post" className="object-cover" />
                                                                )}
                                                            </div>
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="text-sm line-clamp-3 max-w-xs">
                                                                {item.desc}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Author */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <User size={16} className="text-info" />
                                                        <div>
                                                            <div className="font-medium">{item.user?.name}</div>
                                                            <Link
                                                                to={`/users/${item.user?._id}`}
                                                                className="text-xs text-base-content/70">@{item.user?.username}</Link>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Contest */}
                                                <td>
                                                    {item.contest ? (
                                                        <div className="flex items-center gap-2">
                                                            <Trophy size={16} className="text-warning" />
                                                            <Link
                                                                to={`/contests/${item.contest._id}`}
                                                                className="link link-warning text-sm flex items-center gap-1"
                                                            >
                                                                {item.contest.title}
                                                                <ExternalLink size={10} />
                                                            </Link>
                                                        </div>
                                                    ) : (
                                                        <span className="text-sm text-base-content/50">No contest</span>
                                                    )}
                                                </td>

                                                {/* Engagement */}
                                                <td>
                                                    <div className="space-y-1">
                                                        <div className="flex items-center gap-4">
                                                            <div className="flex items-center gap-1">
                                                                <Heart size={12} className="text-red-500" />
                                                                <span className="text-xs">{item.likes_count || 0}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <ThumbsDown size={12} className="text-gray-500" />
                                                                <span className="text-xs">{item.dislikes_count || 0}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Activity size={12} className="text-blue-500" />
                                                            <Link
                                                                to={`/admin/posts/likes/${item._id}`}
                                                                className="link link-info text-xs"
                                                            >
                                                                {item.viewsCount || 0} views
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* Status */}
                                                <td>
                                                    <div className="flex flex-col gap-1  w-auto">
                                                        <div className='w-[120px]'>
                                                            <div
                                                                className={` flex justify-center rounded-lg ${item.status === 'Published' ?
                                                                    'bg-success' :
                                                                    item.status === 'Under Review' ?
                                                                        'bg-warning' : 'bg-error'


                                                                    } `}

                                                            >
                                                                {item.status}
                                                            </div>
                                                        </div>
                                                        <div className='w-[120px]'>
                                                            {item.el_status && (
                                                                <div className=" bg-secondary text-white flex justify-center rounded-lg ">
                                                                    {item.el_status}
                                                                </div>
                                                            )}
                                                        </div>

                                                    </div>
                                                </td>

                                                <td>
                                                    {item?.isBlocked ? 'Blocked' : 'Unblocked'}
                                                </td>

                                                <td>
                                                    {item?.reportsCount}
                                                </td>

                                                {/* Trending */}
                                                <td>
                                                    <div className={`badge ${item.trending === 1 ? 'badge-error' : 'badge-ghost'}`}>
                                                        {item.trending === 1 ? (
                                                            <>
                                                                <TrendingUp size={10} className="mr-1" />
                                                                Trending
                                                            </>
                                                        ) : (
                                                            'Not Trending'
                                                        )}
                                                    </div>
                                                </td>

                                                {/* Published Date */}
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={12} className="text-gray-500" />
                                                        <span className="text-sm">
                                                            {new Date(item.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </td>

                                                {/* Actions */}
                                                <td>
                                                    <Link
                                                        to={`/posts/${item._id}`}
                                                        className="btn btn-ghost btn-sm text-primary hover:bg-primary hover:text-primary-content"
                                                    >
                                                        <Eye size={14} />
                                                        View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Empty State */}
                            {posts?.docs?.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <Image size={48} className="text-base-content/30 mb-4" />
                                    <h3 className="text-lg font-semibold text-base-content/70">No posts found</h3>
                                    <p className="text-base-content/50">Posts will appear here when users create them</p>
                                </div>
                            )}

                            {/* Pagination */}
                            {posts && posts.docs && posts.docs.length > 0 && (
                                <div className="border-t border-base-300 p-4">
                                    <Pagination data={posts} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
