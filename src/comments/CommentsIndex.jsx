import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { 
  MessageCircle,
  User,
  Calendar,
  ExternalLink,
  Eye,
  Search,
  Filter
} from 'lucide-react'
import Pagination from '../components/Pagination'
import { useForm } from 'react-hook-form'

export default function CommentsIndex() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()

  const { register, handleSubmit, watch } = useForm({
    defaultValues: {
      period: 'All',
      from: '',
      to: '',
      search: ''
    }
  })

  const getComments = async (page) => {
    try {
      setLoading(true)
      let url = `${import.meta.env.VITE_BASE_URL}/admin/comments?page=${page}`
      const qp = searchParams.toString()
      if (qp) url += `&${qp}`
      const res = await axios.get(url, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = res.data
      setComments(jsonRes.data)
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getComments(searchParams.get('page') || 1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const onSubmit = (data) => {
    searchParams.set('page', 1)
    searchParams.set('period', data.period)
    searchParams.set('from', data.from)
    searchParams.set('to', data.to)
    searchParams.set('search', data.search)
    setSearchParams(searchParams)
  }

  return (
    <div className="p-6 space-y-6 bg-base-100 min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
            <MessageCircle className="text-primary" size={32} />
            Comments Management
          </h1>
          <p className="text-base-content/70 mt-1">Review and manage user comments</p>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-figure text-primary">
              <MessageCircle size={24} />
            </div>
            <div className="stat-title">Total Comments</div>
            <div className="stat-value text-primary">{comments?.totalDocs || 0}</div>
          </div>
        </div>
      </div>

      {/* Filters Card */}
      <div className="card bg-base-200">
        <div className="card-body">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className='flex gap-4 items-center'>
              <Filter className="text-primary" size={20} />
              <h2 className="card-title">Filter Comments</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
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
                    Search Comments
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Search by comment text"
                  className="input input-bordered w-full"
                  {...register('search')}
                />
              </div>

              {/* Apply Filters */}
              <div className="flex justify-end mt-6">
                <button type="submit" className="btn w-full btn-primary">
                  <Search size={16} />
                  Apply Filters
                </button>
              </div>

            </div>


          </form>
        </div>
      </div>

      {/* Comments Table Card */}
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
                      <th className="font-semibold">Comment</th>
                      <th className="font-semibold">User</th>
                      <th className="font-semibold">Post</th>
                      <th className="font-semibold">Reply To</th>
                      <th className="font-semibold">Status</th>
                      <th className="font-semibold">Created</th>
                      <th className="font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comments?.docs?.map((item, index) => (
                      <tr key={item._id || index} className="hover">
                        {/* Comment Text */}
                        <td>
                          <p className="text-sm line-clamp-3 max-w-xs">
                            {item.comment}
                          </p>
                        </td>

                        {/* User */}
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

                        {/* Post */}
                        <td>
                          {item.post ? (
                            <Link
                              to={`/posts/${item.post._id}`}
                              className="link link-warning text-sm flex items-center gap-1"
                            >
                              View Post
                              <ExternalLink size={10} />
                            </Link>
                          ) : (
                            <span className="text-sm text-base-content/50">No post</span>
                          )}
                        </td>

                        {/* Reply To */}
                        <td>
                         {
                            item.reply_to_comment?.name
                         }
                           
                        </td>

                        {/* Status */}
                        <td>
                          <div className='w-[120px]'>
                            <div className={`flex justify-center rounded-lg ${item.status === 1 ? 'bg-success' : 'bg-error'}`}>
                              {item.status === 1 ? 'Active' : 'Disabled'}
                            </div>
                          </div>
                        </td>

                        {/* Created Date */}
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
                          {item.post && (
                            <Link
                              to={`/posts/${item.post._id}`}
                              className="btn btn-ghost btn-sm text-primary hover:bg-primary hover:text-primary-content"
                            >
                              <Eye size={14} />
                              View Post
                            </Link>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Empty State */}
              {comments?.docs?.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <MessageCircle size={48} className="text-base-content/30 mb-4" />
                  <h3 className="text-lg font-semibold text-base-content/70">No comments found</h3>
                  <p className="text-base-content/50">Comments will appear here when users add them</p>
                </div>
              )}

              {/* Pagination */}
              {comments && comments.docs && comments.docs.length > 0 && (
                <div className="border-t border-base-300 p-4">
                  <Pagination data={comments} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
