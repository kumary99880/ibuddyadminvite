
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router'
import { useForm } from 'react-hook-form'

export default function AdvertisementIndex() {
  const [advertisements, setAdvertisements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalDocs, setTotalDocs] = useState(0)
  const [limit, setLimit] = useState(10)
  const [searchTerm, setSearchTerm] = useState('')

  const [searchParams, setSearchParams] = useSearchParams();


  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      serach: searchParams.get("search") || ""
    }
  })




  useEffect(() => {
    fetchAdvertisements()
  }, [currentPage, limit, searchParams])

  const fetchAdvertisements = async () => {
    try {
      setLoading(true)

      const query ={
        page: searchParams.get('page') || 1,
        limit: searchParams.get('limit') || 10,
        search: searchParams.get('search') || "",
      }

          const queryString = new URLSearchParams(query).toString();

      const token = localStorage.getItem('token')

      if (!token) {
        setError('Authentication token not found. Please login again.')
        return
      }

      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/advertisements?${queryString}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
       
      })

      if (response.data.success) {
        setAdvertisements(response.data.data.docs)
        setTotalPages(response.data.data.totalPages || 1)
        setTotalDocs(response.data.data.totalDocs || 0)
      } else {
        setError('Failed to fetch advertisements')
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Authentication failed. Please login again.')
        localStorage.removeItem('token')
      } else {
        setError('Error fetching advertisements: ' + (err.response?.data?.message || err.message))
      }
    } finally {
      setLoading(false)
    }
  }

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit)
    setCurrentPage(1)
  }



  const onSubmit = (data) => {
    const params = new URLSearchParams();
    params.set("page", 1);
    params.set("search", data.search.trim());

    setSearchParams(params)
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'Live': 'badge-success',
      'Paused': 'badge-warning',
      'Expired': 'badge-error',
      'Draft': 'badge-neutral'
    }
    return statusColors[status] || 'badge-neutral'
  }

  const renderPagination = () => {
    const pages = []
    const maxVisiblePages = 5
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1)
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          className={`btn btn-sm ${currentPage === i ? 'btn-active btn-primary' : 'btn-outline'}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>
      )
    }

    return (
      <div className="flex justify-center items-center space-x-2 mt-6">
        <button
          className="btn btn-sm btn-outline"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          «
        </button>
        {startPage > 1 && (
          <>
            <button className="btn btn-sm btn-outline" onClick={() => handlePageChange(1)}>1</button>
            {startPage > 2 && <span className="px-2">...</span>}
          </>
        )}
        {pages}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-2">...</span>}
            <button className="btn btn-sm btn-outline" onClick={() => handlePageChange(totalPages)}>{totalPages}</button>
          </>
        )}
        <button
          className="btn btn-sm btn-outline"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          »
        </button>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-error max-w-md mx-auto mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{error}</span>
      </div>
    )
  }

  return (
    <div className="p-6 ">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Advertisements</h1>
        <p className="text-gray-600">Manage and monitor your advertisement campaigns</p>
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

        <div className="flex-1">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="form-control">
              <div className="input-group">
                <input
                  type="text"
                  {...register('search')}
                  placeholder="Search advertisements..."
                  className="input input-bordered flex-1"


                />
                <button className="btn btn-square border border-gray-300  ml-2"
                  type='submit'
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </div>


        <div className="flex gap-2">
          <select
            className="select select-bordered"
            value={limit}
            onChange={(e) => handleLimitChange(Number(e.target.value))}
          >
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
            <option value={100}>100 per page</option>
          </select>

        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-title">Total Ads</div>
          <div className="stat-value text-primary">{totalDocs}</div>
        </div>
        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-title">Current Page</div>
          <div className="stat-value text-info">{currentPage} of {totalPages}</div>
        </div>
        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-title">Live Ads</div>
          <div className="stat-value text-success">{advertisements.filter(ad => ad.status === 'Live').length}</div>
        </div>
        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-title">Enabled</div>
          <div className="stat-value text-accent">{advertisements.filter(ad => ad.enable === 1).length}</div>
        </div>
      </div>

      {/* Advertisements Table */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra">
              <thead className='bg-primary text-primary-content'>
                <tr>
                  <th>Advertisement</th>
                  <th>User</th>
                  <th>Business</th>
                  <th>Status</th>
                  <th>Duration</th>
                  <th>Age Range</th>
                  <th>Location</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {advertisements.map((ad) => (
                  <tr key={ad._id} className="hover">
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="avatar">
                          <div className="mask mask-squircle w-12 h-12">
                            <img
                              src={ad.post?.image || '/images/logo.png'}
                              alt="Post thumbnail"
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-sm">{ad.cta_text}</div>
                          <div className="text-sm opacity-50">
                            <a href={ad.cta_link} target="_blank" rel="noopener noreferrer" className="link link-primary">
                              {ad.cta_link}
                            </a>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="avatar">
                          <div className="mask mask-circle w-8 h-8">
                            <img
                              src={ad.user?.image ? `https://imerge-leadbuy1.s3.ap-south-1.amazonaws.com/${ad.user.image}` : '/images/logo.png'}
                              alt={ad.user?.name}
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-medium text-sm">{ad.user?.name}</div>
                          <div className="text-xs opacity-50">@{ad.user?.username}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div className="font-medium text-sm">{ad.business?.name}</div>
                        <div className="text-xs opacity-50">{ad.business?.email}</div>
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-col space-y-1 w-[80px] ">
                        <span className={`badge ${getStatusBadge(ad.status)} badge-sm`}>
                          {ad.status}
                        </span>
                        <span className={`badge ${ad.enable ? 'badge-success' : 'badge-error'} badge-xs`}>
                          {ad.enable ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="font-mono text-sm">{ad.duration} days</span>
                    </td>
                    <td>
                      <span className="text-sm">{ad.min_age} - {ad.max_age} years</span>
                    </td>
                    <td>
                      <div className="text-sm">
                        <div className="truncate max-w-32" title={ad.gps_address}>
                          {ad.gps_address}
                        </div>
                        <div className="text-xs opacity-50">
                          {ad.lat?.toFixed(4)}, {ad.lng?.toFixed(4)}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-xs">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01" />
                          </svg>
                        </label>
                        <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                          <li><Link to={`/advertisements/${ad._id}`}>View Details</Link></li>
                          {/* <li><a>Edit</a></li> */}
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {advertisements.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No advertisements found</h3>
              <p className="text-gray-500 mb-4">Get started by creating your first advertisement campaign.</p>
              <button className="btn btn-primary">
                Create Advertisement
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && renderPagination()}

      {/* Pagination Info */}
      {advertisements.length > 0 && (
        <div className="text-center text-sm text-gray-500 mt-4">
          Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, totalDocs)} of {totalDocs} results
        </div>
      )}
    </div>
  )
}
