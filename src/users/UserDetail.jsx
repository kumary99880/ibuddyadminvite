import React, { useEffect, useState } from 'react'
import { useParams, Link, useSearchParams } from 'react-router'
import {
  User,
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Activity,
  Users,
  Award,
  ExternalLink,
  Clock,
  Globe,
  Heart,
  ThumbsDown,
  Eye,
  Image,
  TrendingUp,
  X,
  CreditCard,
  DollarSign,
  Trophy,
  FileText,
  Ticket,
  MessageCircle,
  FolderClosed,
  Key
} from 'lucide-react'
import axios from 'axios'
import FollowersList from './FollowersList'
import FollowingList from './FollowingList'
import Modal from '../components/Modal'
import Pagination from '../components/Pagination'
import { Switch } from '@headlessui/react'
import { toast } from 'react-toastify'
import js from '@eslint/js'


export default function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [userPosts, setUserPosts] = useState([])
  const [userTransaction, setUserTransaction] = useState([])
  const [userPostReports, setUserPostReports] = useState([])
  const [userComments, setUserComments] = useState([])
  const [userLoginActivity, setLoginActivity] = useState([])
  const [loading, setLoading] = useState(true)
  const [postsLoading, setPostsLoading] = useState(false)
  const [transactionLoading, setTransactions] = useState(false)
  const [previousImage, setPreviousImage] = useState(false)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [showModal, setShowModal] = useState(false)
  const [activeFollower, setActiveFollower] = useState("followers");
  const [searchParams, setSearchParams] = useSearchParams()


  const getUser = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/users/${id}`, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })

      setUser(response.data.data)



    } catch (error) {
      console.error('Error fetching user:', error)
      setError('Failed to load user details')
    } finally {
      setLoading(false)
    }
  }

  const getLoginActivity = async (page) => {
    try {
      setLoading(true)
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/user-login-activity/${id}`, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        },
        params:{
          page
        }
      })

      setLoginActivity(response.data.data)


    } catch (error) {
      console.error('Error fetching getLoginActivity:', error)
      setError('Failed to load getLoginActivity details')
    } finally {
      setLoading(false)
    }
  }

  const getUserPosts = async (page) => {
    try {
      setPostsLoading(true);

      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/posts`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
          params: {
            user_id: id,
            page: page,
            limit: 10
          },
        }
      );

      setUserPosts(response.data.data || []);
    } catch (error) {
      console.error("Error fetching user posts:", error);
    } finally {
      setPostsLoading(false);
    }
  };


  const getUserTransactions = async (page) => {
    try {
      setTransactions(true);

      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/transactions`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
          params: {
            user_id: id,
            page: page,
            limit: 10
          },
        }
      );

      setUserTransaction(response.data.data || []);
    } catch (error) {
      console.error("Error fetching user posts:", error);
    } finally {
      setTransactions(false);
    }
  };


  const getUserPostReports = async (page) => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/post-report`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
          params: {
            user_id: id,
            page: page,
            limit: 10
          },
        }
      );

      setUserPostReports(response.data.data || []);
    } catch (error) {
      console.error("Error fetching user posts:", error);
    } finally {
      setLoading(false);
    }
  };


  const getUserComments = async (page) => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/comments`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
          params: {
            user_id: id,
            page: page,
            limit: 10
          },
        }
      );

      setUserComments(response.data.data || []);
    } catch (error) {
      console.error("Error fetching user posts:", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (id) {
      getUser()
      getUserPosts(searchParams.get('page') || 1)
      getUserTransactions(searchParams.get('page') || 1)
      getUserPostReports(searchParams.get('page') || 1)
      getUserComments(searchParams.get('page') || 1)
      getLoginActivity(searchParams.get('page') || 1)
    }
  }, [id, searchParams])

  useEffect(() => {
    if (id && activeTab === 'posts') {
      getUserPosts()
    }

    if (id && activeTab === 'transactions') {
      getUserTransactions()
    }

    if (id && activeTab === 'postReports') {
      getUserPostReports()
    }

    if (id && activeTab === 'comments') {
      getUserComments()
    }

    if (id && activeTab === 'loginActivity') {
      getLoginActivity()
    }
  }, [id, activeTab])




  const BlockUser = async (blocked) => {
    try {
      const confirmAction = window.confirm(
        `Are you sure you want to ${blocked == true ? 'Unblock' : 'Block'} this user?`
      );

      if (!confirmAction) return;

      const newStatus = !blocked;

      const response = await axios.put(
        `${import.meta.env.VITE_BASE_URL}/api/blocked-user/${id}`,
        { blocked: newStatus },
        {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token')
          }
        }
      );

      const jsonRes = response.data;

      if (jsonRes.success) {

        setUser(prev => ({ ...prev, blocked: jsonRes.user.blocked }));
        toast.success(`${jsonRes.user.blocked ? 'Blocked' : 'Unblocked'} user`);
      }

    } catch (error) {
      console.error(error.message);
      toast.error('Something went wrong!');
    }
  };


  if (loading) {
    return (
      <div className="p-6 bg-base-100 min-h-screen">
        <div className="flex items-center justify-center py-12">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="p-6 bg-base-100 min-h-screen">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <User size={48} className="text-base-content/30 mb-4" />
          <h3 className="text-lg font-semibold text-base-content/70">User not found</h3>
          <p className="text-base-content/50 mb-4">{error || 'The user you are looking for does not exist'}</p>
          <Link to="/users" className="btn btn-primary">
            <ArrowLeft size={16} />
            Back to Users
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 bg-base-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/users" className="btn btn-ghost btn-sm">
            <ArrowLeft size={16} />
            Back to Users
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-base-content">User Details</h1>
            <p className="text-base-content/70">Detailed information about {user.name}</p>
          </div>
        </div>

        <div className='flex gap-4 items-center'>
          <h2 className='text-xl font-bold'>User Blocked : </h2>
          <Switch
            checked={user.blocked == 1}
            onChange={(val) => BlockUser(val ? 1 : 0)}
            className={`${user.blocked == 1 ? 'bg-primary' : 'bg-gray-300'} 
                                                      relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
          >
            <span className="sr-only">Enable or disable contest</span>
            <span
              className={`${user.blocked == 1 ? 'translate-x-6' : 'translate-x-1'} 
                                                          inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
            />
          </Switch>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-bordered">
        <button
          className={`tab tab-lg ${activeTab === 'profile' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <User size={16} className="mr-2" />
          Profile Information
        </button>
        <button
          className={`tab tab-lg ${activeTab === 'posts' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          <Image size={16} className="mr-2" />
          Posts ({userPosts.totalDocs || 0})
        </button>

        <button
          className={`tab tab-lg ${activeTab === 'transactions' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          <CreditCard size={16} className="mr-2" />
          Transactions
          ({userTransaction.totalDocs || 0})
        </button>


        <button
          className={`tab tab-lg ${activeTab === 'postReports' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('postReports')}
        >
          <FolderClosed size={16} className="mr-2" />
          Post Reports
          ({userPostReports.totalDocs || 0})
        </button>

        <button
          className={`tab tab-lg ${activeTab === 'comments' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('comments')}
        >
          <MessageCircle size={16} className="mr-2" />
          Comments
          ({userComments.totalDocs || 0})
        </button>


        <button
          className={`tab tab-lg ${activeTab === 'loginActivity' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('loginActivity')}
        >
          <Key size={16} className="mr-2" />
         
          Login Activity
          ({userLoginActivity.totalDocs || 0})
        </button>

      </div>



      {/* Tab Content */}

      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <div className="lg:col-span-1">
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body text-center">
                <div className="avatar mx-auto mb-4">
                  <div className="mask mask-circle w-24 h-24 cursor-pointer "
                    onClick={() => setPreviousImage(true)}
                  >
                    {user.image ? (
                      <img src={user.image} alt={user.name} className="object-cover" />
                    ) : (
                      <div className="bg-primary/10 w-full h-full flex items-center justify-center">
                        <User size={32} className="text-primary" />
                      </div>
                    )}
                  </div>
                </div>

                <h2 className="card-title justify-center text-2xl">{user.name}</h2>
                <p className="text-base-content/70">@{user.username}</p>

                {/* Stats */}
                <div className="stats stats-vertical shadow mt-4">
                  <div className="stat">
                    <div className="stat-figure text-primary">
                      <Users size={20} />
                    </div>
                    <div className="stat-title">Followers</div>
                    <div
                      className="stat-value cursor-pointer text-primary"
                      onClick={() => {

                        setShowModal(!showModal)
                        setActiveFollower('followers')
                      }}
                    >
                      {user.followers_count || 0}
                    </div>
                  </div>


                  <div className="stat">
                    <div className="stat-figure text-primary">
                      <Users size={20} />
                    </div>
                    <div className="stat-title">Followering</div>
                    <div
                      className="stat-value cursor-pointer text-primary"
                      onClick={() => {
                        setActiveFollower('following')
                        setShowModal(!showModal)
                      }}
                    >
                      {user.followings_count || 0}
                    </div>
                  </div>

                  <div className="stat">
                    <div className="stat-figure text-secondary">
                      <Award size={20} />
                    </div>
                    <div className="stat-title">Points</div>
                    <div className="stat-value text-secondary">{user.points || 0}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <Modal show={previousImage} onClose={() => setPreviousImage(false)}>
            <div className="max-w-2xl mx-auto  bg-gray-100  rounded-3xl p-10 shadow-2xl">
              {/* Image Preview */}
              {previousImage && (
                user.image ? (
                  <div className=''>

                    {/* Close Button */}
                    <div className='flex justify-end px-4 py-4'>
                      <button
                        className="btn btn-ghost btn-sm    rounded-lg shadow-md"
                        onClick={() => setPreviousImage(false)}
                      >

                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex justify-center   ">
                      <div className="relative">
                        {/* Profile Image */}
                        <img
                          src={user.image}
                          alt={user.name}
                          className="object-cover w-[400px] h-[400px] rounded-full"
                        />
                      </div>
                    </div>
                  </div>

                ) : (
                  <div className="bg-primary/10 w-full h-full flex items-center justify-center">
                    <User size={32} className="text-primary" />
                  </div>
                )
              )}
            </div>
          </Modal>


          {/* Details Cards */}
          <div className="lg:col-span-2 space-y-6">




            {/* Contact Information */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h3 className="card-title flex items-center gap-2">
                  <Mail className="text-primary" size={20} />
                  Contact Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-3">
                    <Phone className="text-info" size={16} />
                    <div>
                      <div className="text-sm text-base-content/70">Phone</div>
                      <div className="font-medium">{user.phone || 'Not provided'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="text-info" size={16} />
                    <div>
                      <div className="text-sm text-base-content/70">Email</div>
                      <div className="font-medium">{user.email || 'Not provided'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h3 className="card-title flex items-center gap-2">
                  <User className="text-primary" size={20} />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="text-warning" size={16} />
                    <div>
                      <div className="text-sm text-base-content/70">Age</div>
                      <div className="font-medium">{user.age || 'Not provided'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <User className="text-warning" size={16} />
                    <div>
                      <div className="text-sm text-base-content/70">Gender</div>
                      <div className="font-medium">{user.gender || 'Not provided'}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="text-success" size={16} />
                    <div>
                      <div className="text-sm text-base-content/70">Joined On</div>
                      <div className="font-medium">{new Date(user.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Activity Information */}
            {user.login_activity && (
              <div className="card bg-base-200 shadow-lg">
                <div className="card-body">
                  <h3 className="card-title flex items-center gap-2">
                    <Activity className="text-primary" size={20} />
                    Login Activity
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="flex items-center gap-3">
                      <Clock className="text-success" size={16} />
                      <div>
                        <div className="text-sm text-base-content/70">Last Login</div>
                        <div className="font-medium">
                          {new Date(user.login_activity.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {user.login_activity.ip_address && (
                      <div className="flex items-center gap-3">
                        <Globe className="text-info" size={16} />
                        <div>
                          <div className="text-sm text-base-content/70">IP Address</div>
                          <div className="font-medium">
                            <a
                              href={`https://whatismyipaddress.com/ip/${user.login_activity.ip_address}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="link link-info flex items-center gap-1"
                            >
                              {user.login_activity.ip_address}
                              <ExternalLink size={12} />
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Additional Information */}
            <div className="card bg-base-200 shadow-lg">
              <div className="card-body">
                <h3 className="card-title flex items-center gap-2">
                  <Award className="text-primary" size={20} />
                  Account Status
                </h3>

                <div className="mt-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Account Status</span>
                    <div className="badge badge-success">Active</div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">User ID</span>
                    <code className="bg-base-300 px-2 py-1 rounded text-sm">{user.id || user._id}</code>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-base-content/70">Profile Completion</span>
                    <div className="flex items-center gap-2">
                      <progress
                        className="progress progress-primary w-20"
                        value={calculateProfileCompletion(user)}
                        max="100"
                      ></progress>
                      <span className="text-sm">{calculateProfileCompletion(user)}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}



      {/* Posts Content */}
      {activeTab === 'posts' && (
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">


            {/* {postsLoading ? (
              <div className="flex items-center justify-center py-12">
                <span className="loading loading-spinner loading-lg text-primary"></span>
              </div>
            ) : */}

            {userPosts?.docs?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th>Post</th>
                      <th>Contest</th>
                      <th>Engagement</th>
                      <th>Status</th>
                      <th>Published</th>
                      <th>Boosted</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {postsLoading ? (
                      <div className="flex items-center justify-center py-12">
                        <span className="loading loading-spinner loading-lg text-primary"></span>
                      </div>
                    ) :
                      (

                        userPosts.docs.map((post) => (
                          <tr key={post._id} className="hover">
                            {/* Post */}
                            <td>
                              <div className="flex items-start gap-3">
                                <div className="avatar">
                                  <div className="mask mask-squircle w-16 h-16">
                                    {post.image ? (
                                      <img
                                        src={post.image}
                                        alt="Post"
                                        className="object-cover"
                                      />
                                    ) : (
                                      <div className="bg-base-300 flex items-center justify-center w-16 h-16 rounded">
                                        <Image size={20} className="text-base-content/40" />
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm line-clamp-3">{post.desc}</p>
                                </div>
                              </div>
                            </td>

                            {/* Contest */}
                            <td className="text-sm">{post.contest?.title || "No Contest"}</td>

                            {/* Engagement */}
                            <td>
                              <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2 text-xs">
                                  <Heart size={12} className="text-red-500" />
                                  <span>{post.likes_count || 0} likes</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs">
                                  <ThumbsDown size={12} className="text-gray-500" />
                                  <span>{post.dislikes_count || 0} dislikes</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs">
                                  <Eye size={12} className="text-blue-500" />
                                  <span>{post.viewsCount || 0} views</span>
                                </div>
                              </div>
                            </td>

                            {/* Status */}
                            <td>
                              <div className="flex flex-col gap-1">
                                <div
                                  className={`badge w-[110px] badge-sm ${post.status === "Published"
                                    ? "bg-success"
                                    : post.status === "Draft"
                                      ? "bg-warning"
                                      : "bg-error"
                                    }`}
                                >
                                  {post.status}
                                </div>

                                {post.el_status && (
                                  <div className="badge w-[110px] badge-sm badge-secondary">
                                    {post.el_status}
                                  </div>
                                )}

                                {post.trending === 1 && (
                                  <div className="badge badge-sm badge-error flex items-center gap-1">
                                    <TrendingUp size={10} />
                                    Trending
                                  </div>
                                )}
                              </div>
                            </td>

                            {/* Published */}
                            <td className="text-sm">
                              {new Date(post.createdAt).toLocaleDateString("en-GB", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })}
                            </td>

                            {/* Boosted */}
                            <td>
                              <div
                                className={`flex w-[100px] justify-center rounded-lg text-white ${post.is_boosted ? "bg-success" : "bg-secondary"
                                  }`}
                              >
                                {post.is_boosted ? "Boosted" : "Not Boosted"}
                              </div>
                            </td>

                            {/* Actions */}
                            <td>
                              <Link
                                to={`/posts/${post._id}`}
                                className="btn btn-ghost btn-sm text-primary hover:bg-primary hover:text-primary-content"
                              >
                                <Eye size={14} />
                                View
                              </Link>
                            </td>
                          </tr>
                        ))

                      )}

                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-center text-sm text-gray-500 mt-4">No posts found.</p>
            )}


            {/* Pagination */}
            {userPosts?.docs?.length > 0 && (
              <div className="border-t border-base-300 p-4">
                <Pagination data={userPosts} />
              </div>
            )}
          </div>
        </div>
      )}


      {/* Transactions Content */}
      {activeTab === 'transactions' && (
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">


            {userTransaction?.docs?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th className="font-semibold">Transaction ID</th>
                      <th className="font-semibold">Amount</th>
                      <th className="font-semibold">Type</th>
                      <th className="font-semibold">Related Content</th>
                      <th className="font-semibold">Payment Info</th>
                      <th className="font-semibold">Status</th>
                      <th className="font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userTransaction?.docs?.map((item, index) => (
                      <tr key={item._id} className="hover">
                        {/* Transaction ID */}
                        <td>
                          <div className="flex items-center gap-2">
                            <CreditCard size={16} className="text-primary" />
                            <code className="bg-base-300 px-2 py-1 rounded text-sm">
                              {item.txn_id}
                            </code>
                          </div>
                        </td>

                        {/* Amount */}
                        <td>
                          <div className="flex items-center gap-2">
                            <DollarSign size={16} className="text-success" />
                            <span className="font-bold text-success">Rs.{item.amount}</span>
                          </div>
                        </td>

                        {/* Type */}
                        <td>
                          <div className="space-y-1">
                            {item.contest && (
                              <div className="badge badge-warning">Contest</div>
                            )}
                            {item.post && (
                              <div className="badge badge-info">Post</div>
                            )}
                            {item.eventTicket && (
                              <div className="badge badge-secondary">Event Ticket</div>
                            )}
                            {item.advertisement && (
                              <div className="badge badge-accent">Advertisement</div>
                            )}
                            {!item.contest && !item.post && !item.eventTicket && !item.advertisement && (
                              <div className="badge badge-ghost">Other</div>
                            )}
                          </div>
                        </td>

                        {/* Related Content */}
                        <td>
                          <div className="space-y-1">
                            {item.contest && (
                              <div className="flex items-center gap-2">
                                <Trophy size={14} className="text-warning" />
                                <span className="text-sm">
                                  Contest Payment
                                </span>
                              </div>
                            )}
                            {item.post && (
                              <div className="flex items-center gap-2">
                                <FileText size={14} className="text-info" />
                                <span className="text-sm">
                                  Post Payment
                                </span>
                              </div>
                            )}
                            {item.eventTicket && (
                              <div className="flex items-center gap-2">
                                <Ticket size={14} className="text-secondary" />
                                <span className="text-sm">
                                  Event Ticket
                                </span>
                              </div>
                            )}
                            {!item.contest && !item.post && !item.eventTicket && (
                              <span className="text-sm text-base-content/50">General Transaction</span>
                            )}
                          </div>
                        </td>

                        {/* Payment Info */}
                        <td>
                          <div className="text-sm space-y-1">
                            {item.mihpayid && (
                              <>
                                <div className="text-base-content/70">MIH Pay ID:</div>
                                <code className="bg-base-300 px-1 py-0.5 rounded text-xs">
                                  {item.mihpayid}
                                </code>
                              </>
                            )}
                            {item.pg_type && (
                              <div className="text-base-content/70">
                                Type: {item.pg_type}
                              </div>
                            )}
                            {!item.mihpayid && !item.pg_type && (
                              <span className="text-base-content/50">N/A</span>
                            )}
                          </div>
                        </td>

                        {/* Status */}
                        <td>
                          <div className={`badge ${item.status === 'Pending' ? 'badge-warning' :
                            item.status === 'success' ? 'badge-success' :
                              item.status === 'failure' ? 'badge-error' :
                                'badge-warning'
                            } badge-lg`}>
                            {item.status}
                          </div>
                        </td>

                        {/* Date */}
                        <td>
                          <div className="text-sm space-y-1">
                            <div>{item.createdAt}</div>
                            {item.updatedAt !== item.createdAt && (
                              <div className="text-xs text-base-content/50">
                                Updated: {new Date(item.updatedAt).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <CreditCard size={48} className="mx-auto text-base-content/30 mb-4" />
                <p className="text-base-content/60">No transactions found for this user.</p>
              </div>
            )}

            {/* Show transaction count */}
            {/* Pagination */}
            {userTransaction?.docs?.length > 0 && (
              <div className="border-t border-base-300 p-4">
                <Pagination data={userTransaction} />
              </div>
            )}
          </div>
        </div>
      )}



      {/* Post Reports Content */}

      {activeTab === 'postReports' && (
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">


            {userPostReports?.docs?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th className="font-semibold">Post Content</th>
                      <th className="font-semibold">User</th>
                      <th className="font-semibold">Reason</th>
                      <th className="font-semibold">Reported At</th>
                      {/* <th className="font-semibold">Actions</th> */}
                    </tr>
                  </thead>
                  <tbody>
                    {userPostReports.docs.map((item, index) => (
                      <tr key={item._id || index} className="hover">
                        {/* Post Content */}
                        <td>
                          <div
                            className="flex items-start gap-4 cursor-pointer"
                            onClick={() => navigate(`/posts/${item.post._id}`)}
                          >
                            <div className="avatar">
                              <div className="mask mask-squircle w-16 h-16">
                                {item.post?.image && (
                                  <img
                                    src={item.post.image}
                                    alt="Post"
                                    className="object-cover"
                                  />
                                )}
                              </div>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm line-clamp-3 max-w-xs">
                                {item.post?.desc}
                              </p>
                              <a className='hover:text-blue-500 border-b border-blue-500'>View post</a>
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
                                className="text-xs text-base-content/70"
                              >
                                @{item.user?.username}
                              </Link>
                            </div>
                          </div>
                        </td>

                        {/* Reason */}
                        <td>{item.reason}</td>

                        {/* Reported Date */}
                        <td>
                          <div className="flex items-center gap-2">
                            <Calendar size={12} className="text-gray-500" />
                            <span className="text-sm">
                              {item.createdAt
                                ? new Date(item.createdAt).toLocaleDateString()
                                : "N/A"}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText size={48} className="mx-auto text-base-content/30 mb-4" />
                <p className="text-base-content/60">No Comments found for this user.</p>
              </div>
            )}

            {/* Pagination */}
            {userPostReports?.docs?.length > 0 && (
              <div className="border-t border-base-300 p-4">
                <Pagination data={userPostReports} />
              </div>
            )}
          </div>
        </div>
      )}


      {/* Post Reports Content */}

      {activeTab === 'comments' && (
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">


            {userComments?.docs?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th className="font-semibold">Comment</th>
                      <th className="font-semibold">User</th>

                      <th className="font-semibold">Reply To</th>
                      <th className="font-semibold">Status</th>
                      <th className="font-semibold">Created</th>
                      <th className="font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userComments?.docs?.map((item, index) => (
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
            ) : (
              <div className="text-center py-8">
                <FileText size={48} className="mx-auto text-base-content/30 mb-4" />
                <p className="text-base-content/60">No post reports found for this user.</p>
              </div>
            )}

            {/* Pagination */}
            {userComments?.docs?.length > 0 && (
              <div className="border-t border-base-300 p-4">
                <Pagination data={userComments} />
              </div>
            )}
          </div>
        </div>
      )}


      {/* Post Reports Content */}

      {activeTab === 'loginActivity' && (
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">


            {userLoginActivity?.docs?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th className="font-semibold">IP Address</th>
                      <th className="font-semibold">Login Time</th>



                    </tr>
                  </thead>
                  <tbody>
                    {userLoginActivity?.docs?.map((item, index) => (
                      <tr key={item._id || index} className="hover">
                        {/* Comment Text */}
                        <td>
                          <p className="text-sm line-clamp-3 max-w-xs">
                            {item.ip_address}
                          </p>
                        </td>

                        {/* Reply To */}
                        <td>
                          {
                            item.login_time
                          }

                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText size={48} className="mx-auto text-base-content/30 mb-4" />
                <p className="text-base-content/60">No post reports found for this user.</p>
              </div>
            )}

            {/* Pagination */}
            {userLoginActivity?.docs?.length > 0 && (
              <div className="border-t border-base-300 p-4">
                <Pagination data={userLoginActivity} />
              </div>
            )}
          </div>
        </div>
      )}



      {/* Followers List Data */}
      {showModal && (
        activeFollower === "followers" ? (
          <FollowersList
            setShowModal={setShowModal}
            showModal={showModal}
            id={id}
            activeFollower={activeFollower}
          />
        ) : (
          <FollowingList
            setShowModal={setShowModal}
            showModal={showModal}
            id={id}
            activeFollower={activeFollower}
          />
        )
      )}

    </div>
  )
}

// Helper function to calculate profile completion
function calculateProfileCompletion(user) {
  const fields = ['name', 'username', 'phone', 'email', 'age', 'gender', 'image']
  const completedFields = fields.filter(field => user[field] && user[field] !== '')
  return Math.round((completedFields.length / fields.length) * 100)
}
