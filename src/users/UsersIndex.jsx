import React, { useEffect, useState } from 'react'
import { User, Search, Calendar, Filter, Users, Activity, MapPin, ExternalLink, Eye, ArrowUpDown, Download, LockKeyhole } from 'lucide-react'
import axios from 'axios'
import Pagination from '../components/Pagination'
import { useSearchParams, Link } from 'react-router'
import { useForm } from 'react-hook-form'


export default function UsersIndex() {

  const [users, setUsers] = useState(null)

  const [searchParams, setSearchParams] = useSearchParams()



  const [showDate, setShowDate] = useState(false);

  const [loading, setLoading] = useState(true)

  const getUsers = async () => {
    try {
      setLoading(true)
      var url = import.meta.env.VITE_BASE_URL + '/admin/users'
      url += '?' + searchParams.toString()
      const response = await axios.get(url, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = response.data
      console.log(jsonRes)
      setUsers(jsonRes.data)



    } catch (error) {

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getUsers()
  }, [searchParams])



  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      period: 'All',
      from: '',
      to: '',
      search: '',
      sortBy: '',
      blocked: 'All',
      sortByPostReports: ''
    }
  })


  const handleDownload = async () => {
    const confirmDownload = window.confirm("Are you sure you want to download Users?");
    if (!confirmDownload) return;

    try {
      // ✅ Get filters from URL
      const period = searchParams.get("period") || "All";
      const from = searchParams.get("from") || "";
      const to = searchParams.get("to") || "";
      const q = searchParams.get("q") || "";
      const sortBy = searchParams.get("sortBy") || "";
      const sortOrder = searchParams.get("sortOrder") || "";

      // ✅ Build query
      const queryParams = new URLSearchParams();
      if (period && period !== "All") queryParams.append("period", period);
      if (from) queryParams.append("from", from);
      if (to) queryParams.append("to", to);
      if (q) queryParams.append("q", q);
      if (sortBy) queryParams.append("sortBy", sortBy);
      if (sortOrder) queryParams.append("sortOrder", sortOrder);

      // ✅ API call
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/download-users?${queryParams.toString()}`,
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
      link.setAttribute("download", "users.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Users downloaded successfully ✅");
    } catch (error) {
      console.error("Error downloading users:", error);
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };



  const onSubmit = async (data) => {
    searchParams.set('page', 1)
    searchParams.set('period', data.period)
    searchParams.set('from', data.from)
    searchParams.set('to', data.to)
    searchParams.set('q', data.q)


    searchParams.set('blocked', data.blocked)
    searchParams.set('sortByPostReports', data.sortByPostReports)

    if (data.sortBy) {
      const [field, order] = data.sortBy.split('-')
      searchParams.set('sortBy', field)
      searchParams.set('sortOrder', order)
    } else {
      searchParams.delete('sortBy')
      searchParams.delete('sortOrder')
    }
    setSearchParams(searchParams)
  }
  return (
    <div className="p-6 space-y-6 bg-base-100 min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 justify-between">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
            <Users className="text-primary" size={32} />
            Users Management
          </h1>
          <p className="text-base-content/70 mt-1">Manage and monitor user accounts</p>
        </div>
        <div>

        </div>
        <div className='flex  gap-4'>
          {/* <button
            onClick={handleDownload}
            className="btn  btn-primary"
          >
            <Download size={16} /> Download
          </button> */}

          <div className="stats shadow">
            <div className="stat">
              <div className="stat-figure text-primary">
                <Users size={24} />
              </div>
              <div className="stat-title">Total Users</div>
              <div className="stat-value text-primary">{users?.totalDocs || 0}</div>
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
              <h2 className="card-title">Filter Users</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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
                    Search Users
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Search with name or phone number"
                  className="input input-bordered w-full"
                  {...register('q')}
                />
              </div>

              {/* Blocked */}

              <div>
                <label className="label">
                  <span className="label-text font-medium flex items-center gap-2">
                    <LockKeyhole size={16} />

                    Blocked
                  </span>
                </label>
                <select className="select select-bordered w-full" {...register('blocked')}>
                  <option value="All">All </option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium flex items-center gap-2">
                    <ArrowUpDown size={16} />
                    Sort By
                  </span>
                </label>
                <select className="select select-bordered w-full" {...register('sortBy')}>
                  <option value="">Default</option>
                  <option value="points-desc">Points (High to Low)</option>
                  <option value="points-asc">Points (Low to High)</option>
                  <option value="age-desc">Age (High to Low)</option>
                  <option value="age-asc">Age (Low to High)</option>
                  <option value="followers_count-desc">Followers (High to Low)</option>
                  <option value="followers_count-asc">Followers (Low to High)</option>
                  <option value="followings_count-desc">Followings (High to Low)</option>
                  <option value="followings_count-asc">Followings (Low to High)</option>
                </select>
              </div>

              <div>
                <label className='label'>
                  <span className='label-text font-medium flex items-center gap-2'>
                    <ArrowUpDown size={16} />
                    sort By Post Reports
                  </span>
                </label>
                <select className='select select-bordered w-full' {...register('sortByPostReports')}>
                  <option value="">Default</option>
                  <option value="highToLow">High To Low</option>
                  <option value="lowToHigh">Low To High</option>
                </select>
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

      {/* Users Table Card */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body p-0">

          <>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead className="bg-primary text-primary-content">
                  <tr>
                    <th className="font-semibold">User</th>
                    <th className="font-semibold">Contact Info</th>
                    <th className="font-semibold">Stats</th>
                    <th className="font-semibold">Demographics</th>
                    <th className="font-semibold">Blocked/Unblocked</th>
                    <th className="font-semibold">Post Reports Count</th>
                    <th className="font-semibold">Activity</th>
                    <th className="font-semibold">Joined</th>
                    <th className="font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <div className="flex flex-row items-center justify-center gap-4 py-12 animate-pulse">
                      <span className="loading loading-spinner loading-lg text-primary"></span>
                      <h1 className="font-semibold text-gray-400 text-lg">Loading...</h1>
                    </div>
                  ) : (
                    users?.docs?.map((item, index) => (
                      <tr key={item.id || index} className="hover">
                        {/* User Info */}
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="avatar">
                              <div className="mask mask-circle w-12 h-12">
                                {item.image ? (
                                  <img src={item.image} alt={item.name} className="object-cover" />
                                ) : (
                                  <div className="bg-primary/10 w-full h-full flex items-center justify-center">
                                    <User size={20} className="text-primary" />
                                  </div>
                                )}
                              </div>
                            </div>
                            <div>
                              <div className="font-bold text-base-content">{item.name}</div>
                              <div className="text-sm text-base-content/70">@{item.username}</div>
                            </div>
                          </div>
                        </td>

                        {/* Contact Info */}
                        <td>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">{item.phone}</div>
                            <div className="text-xs text-base-content/70">{item.email}</div>
                          </div>
                        </td>

                        {/* Stats */}
                        <td>
                          <div className="flex flex-col  gap-2 w-[100px]">
                            <div className="flex bg-primary justify-center items-center text-[12px] text-white rounded-full">
                              {item.followers_count} followers
                            </div>
                            <div className="flex bg-secondary justify-center text-[12px] items-center text-white rounded-full">
                              {item.points} points
                            </div>
                          </div>
                        </td>





                        {/* Demographics */}
                        <td>
                          <div className="space-y-1 text-sm">
                            <div>Age: <span className="font-medium">{item.age || 'N/A'}</span></div>
                            <div>Gender: <span className="font-medium">{item.gender || 'N/A'}</span></div>
                          </div>
                        </td>

                        <td>
                          {item.blocked === true ? "Blocked" : "Unblocked"}
                        </td>

                        <td>
                          {item.postReports_count ? item.postReports_count : "Null"}
                        </td>

                        {/* Activity */}
                        <td>
                          <div className="space-y-1 text-xs">
                            <div className="flex items-center gap-1">
                              <Activity size={12} className="text-success" />
                              <span>{new Date(item.login_activity?.createdAt).toLocaleDateString()}</span>
                            </div>
                            {item.login_activity?.ip_address && (
                              <div className="flex items-center gap-1">
                                <MapPin size={12} className="text-info" />
                                <a
                                  href={`https://whatismyipaddress.com/ip/${item.login_activity.ip_address}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="link link-info text-xs flex items-center gap-1"
                                >
                                  {item.login_activity.ip_address}
                                  <ExternalLink size={10} />
                                </a>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Joined Date */}
                        <td>
                          <div className="text-sm">
                            {item.createdAt}
                          </div>
                        </td>

                        {/* Actions */}
                        <td>
                          <Link
                            to={`/users/${item.id || item._id}`}
                            className="btn btn-ghost btn-sm text-primary hover:bg-primary hover:text-primary-content"
                          >
                            <Eye size={16} />
                            View
                          </Link>
                        </td>
                      </tr>
                    ))
                  )
                  }

                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {users?.docs?.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Users size={48} className="text-base-content/30 mb-4" />
                <h3 className="text-lg font-semibold text-base-content/70">No users found</h3>
                <p className="text-base-content/50">Try adjusting your search criteria</p>
              </div>
            )}

            {/* Pagination */}
            {users && users.docs.length > 0 && (
              <div className="border-t border-base-300 p-4">
                <Pagination data={users} />
              </div>
            )}
          </>

        </div>
      </div>




    </div>
  )
}
