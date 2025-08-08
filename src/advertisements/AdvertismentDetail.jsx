import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import axios from 'axios'

export default function AdvertismentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [advertisement, setAdvertisement] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState('')

  useEffect(() => {
    if (id) {
      fetchAdvertisementDetail()
    }
  }, [id])

  const fetchAdvertisementDetail = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        setError('Authentication token not found. Please login again.')
        return
      }

      const response = await axios.get(`https://backend.imergebuddy.com/admin/advertisements/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.data.success) {
        setAdvertisement(response.data.data)
      } else {
        setError('Failed to fetch advertisement details')
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Authentication failed. Please login again.')
        localStorage.removeItem('token')
      } else if (err.response?.status === 404) {
        setError('Advertisement not found')
      } else {
        setError('Error fetching advertisement details: ' + (err.response?.data?.message || err.message))
      }
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async () => {
    try {
      const token = localStorage.getItem('token')
      
      const response = await axios.patch(`https://backend.imergebuddy.com/admin/advertisements/${id}/status`, 
        { status: selectedStatus },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )
      
      if (response.data.success) {
        setAdvertisement(prev => ({ ...prev, status: selectedStatus }))
        setShowStatusModal(false)
        setSelectedStatus('')
      }
    } catch (err) {
      console.error('Error updating status:', err)
    }
  }

  const handleEnableToggle = async () => {
    try {
      const token = localStorage.getItem('token')
      const newEnable = advertisement.enable === 1 ? 0 : 1
      
      const response = await axios.patch(`https://backend.imergebuddy.com/admin/advertisements/${id}/enable`, 
        { enable: newEnable },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )
      
      if (response.data.success) {
        setAdvertisement(prev => ({ ...prev, enable: newEnable }))
      }
    } catch (err) {
      console.error('Error updating enable status:', err)
    }
  }

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token')
      
      const response = await axios.delete(`https://backend.imergebuddy.com/admin/advertisements/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      
      if (response.data.success) {
        navigate('/advertisements')
      }
    } catch (err) {
      console.error('Error deleting advertisement:', err)
    }
  }

  const getStatusBadge = (status) => {
    const statusColors = {
      'Approved': 'badge-success',
      'Rejected': 'badge-error',
      'Live': 'badge-info',
      'Paused': 'badge-warning',
      'Expired': 'badge-error',
      'Draft': 'badge-neutral'
    }
    return statusColors[status] || 'badge-neutral'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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
      <div className="p-6 max-w-4xl mx-auto">
        <div className="alert alert-error">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    )
  }

  if (!advertisement) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="alert alert-warning">
          <span>Advertisement not found</span>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Advertisement Details</h1>
          <p className="text-gray-600">ID: {advertisement._id}</p>
        </div>
        <div className="flex gap-2">
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => setShowStatusModal(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Change Status
          </button>
          <button className="btn btn-outline btn-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </button>
          <button 
            className="btn btn-error btn-sm"
            onClick={() => setShowDeleteModal(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Advertisement Info Card */}
          <div className="card bg-base-100">
            <div className="card-body">
              <div className="flex justify-between items-start mb-4">
                <h2 className="card-title text-xl">Advertisement Information</h2>
                <div className="flex gap-2">
                  <span className={`badge ${getStatusBadge(advertisement.status)} badge-lg`}>
                    {advertisement.status}
                  </span>
                  <span className={`badge ${advertisement.enable ? 'badge-success' : 'badge-error'} badge-lg`}>
                    {advertisement.enable ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">CTA Text</span>
                  </label>
                  <p className="text-lg">{advertisement.cta_text}</p>
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">CTA Link</span>
                  </label>
                  <a 
                    href={advertisement.cta_link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="link link-primary text-lg"
                  >
                    {advertisement.cta_link}
                  </a>
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Duration</span>
                  </label>
                  <p className="text-lg">{advertisement.duration} days</p>
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Age Range</span>
                  </label>
                  <p className="text-lg">{advertisement.min_age} - {advertisement.max_age} years</p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Info */}
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title">Location Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="label">
                    <span className="label-text font-semibold">Address</span>
                  </label>
                  <p className="text-lg">{advertisement.gps_address}</p>
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Latitude</span>
                  </label>
                  <p className="font-mono">{advertisement.lat}</p>
                </div>
                <div>
                  <label className="label">
                    <span className="label-text font-semibold">Longitude</span>
                  </label>
                  <p className="font-mono">{advertisement.lng}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Post Information */}
          {advertisement.post && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h2 className="card-title">Associated Post</h2>
                <div className="flex items-start space-x-4">
                  <div className="avatar">
                    <div className="w-24 h-24 rounded-lg">
                      <img 
                        src={advertisement.post.image || '/images/logo.png'} 
                        alt="Post thumbnail"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="label">
                          <span className="label-text font-semibold">Post ID</span>
                        </label>
                        <p className="font-mono">{advertisement.post.post_id}</p>
                      </div>
                      <div>
                        <label className="label">
                          <span className="label-text font-semibold">Status</span>
                        </label>
                        <span className="badge badge-success">{advertisement.post.status}</span>
                      </div>
                      <div className="md:col-span-2">
                        <label className="label">
                          <span className="label-text font-semibold">Description</span>
                        </label>
                        <p>{advertisement.post.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title">Quick Actions</h2>
              <div className="space-y-3">
                <button 
                  className="btn btn-primary btn-block"
                  onClick={() => setShowStatusModal(true)}
                >
                  Change Status
                </button>
                <button 
                  className={`btn btn-block ${advertisement.enable ? 'btn-error' : 'btn-success'}`}
                  onClick={handleEnableToggle}
                >
                  {advertisement.enable ? 'Disable' : 'Enable'}
                </button>
               
              </div>
            </div>
          </div>

          {/* User Information */}
          {advertisement.user && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h2 className="card-title">User Information</h2>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                      <img 
                        src={advertisement.user.image ? `https://imerge-leadbuy1.s3.ap-south-1.amazonaws.com/${advertisement.user.image}` : '/images/logo.png'} 
                        alt={advertisement.user.name}
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold">{advertisement.user.name}</p>
                    <p className="text-sm opacity-70">@{advertisement.user.username}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">Phone:</span>
                    <span className="text-sm">{advertisement.user.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">Age:</span>
                    <span className="text-sm">{advertisement.user.age}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">Points:</span>
                    <span className="text-sm">{advertisement.user.points}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">Role:</span>
                    <span className="badge badge-sm">{advertisement.user.role}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Business Information */}
          {advertisement.business && (
            <div className="card bg-base-100">
              <div className="card-body">
                <h2 className="card-title">Business Information</h2>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-lg">
                     {advertisement.business.logo &&  <img 
                        src={advertisement.business.logo} 
                        alt={advertisement.business.name}
                        className="object-cover"
                      />}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold">{advertisement.business.name}</p>
                    <p className="text-sm opacity-70">{advertisement.business.email}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">Website:</span>
                    <a href={advertisement.business.website} target="_blank" rel="noopener noreferrer" className="text-sm link link-primary">
                      {advertisement.business.website}
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">GST:</span>
                    <span className="text-sm font-mono">{advertisement.business.gst}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm opacity-70">Pin Code:</span>
                    <span className="text-sm">{advertisement.business.pin_code}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Timestamps */}
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title">Timestamps</h2>
              <div className="space-y-2">
                <div>
                  <span className="text-sm opacity-70">Created:</span>
                  <p className="text-sm">{formatDate(advertisement.createdAt)}</p>
                </div>
                <div>
                  <span className="text-sm opacity-70">Updated:</span>
                  <p className="text-sm">{formatDate(advertisement.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Change Modal */}
      {showStatusModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Change Advertisement Status</h3>
            <p className="py-4">Select the new status for this advertisement:</p>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Status</span>
              </label>
              <select 
                className="select select-bordered w-full"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="">Select Status</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
            <div className="modal-action">
              <button 
                className="btn" 
                onClick={() => {
                  setShowStatusModal(false)
                  setSelectedStatus('')
                }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleStatusChange}
                disabled={!selectedStatus}
              >
                Update Status
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Confirm Delete</h3>
            <p className="py-4">Are you sure you want to delete this advertisement? This action cannot be undone.</p>
            <div className="modal-action">
              <button className="btn" onClick={() => setShowDeleteModal(false)}>Cancel</button>
              <button className="btn btn-error" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
