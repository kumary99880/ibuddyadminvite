import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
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
  TrendingUp
} from 'lucide-react'
import axios from 'axios'
import FollowersList from './FollowersList'
import FollowingList from './FollowingList'


export default function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [userPosts, setUserPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [postsLoading, setPostsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [showModal, setShowModal] = useState(false)
  const [activeFollower, setActiveFollower] = useState("followers");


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

  const getUserPosts = async () => {
    try {
      setPostsLoading(true)
      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/posts?user_id=${id}`, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      setUserPosts(response.data.data.docs || [])
    } catch (error) {
      console.error('Error fetching user posts:', error)
    } finally {
      setPostsLoading(false)
    }
  }

  // console.log("lksajksa",followers)

  useEffect(() => {
    if (id) {
      getUser()
      getUserPosts()
    }
  }, [id])

  useEffect(() => {
    if (id && activeTab === 'posts') {
      getUserPosts()
    }
  }, [id, activeTab])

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
          Posts ({userPosts.length})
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
                  <div className="mask mask-circle w-24 h-24">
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
                      className="stat-value text-primary"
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
                      className="stat-value text-primary"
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

      {/* Posts Tab */}
      {activeTab === 'posts' && (
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h3 className="card-title flex items-center gap-2 mb-4">
              <Image className="text-primary" size={20} />
              User Posts
            </h3>

            {postsLoading ? (
              <div className="flex items-center justify-center py-12">
                <span className="loading loading-spinner loading-lg text-primary"></span>
              </div>
            ) : userPosts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th className="font-semibold">Post</th>
                      <th className="font-semibold">Contest</th>
                      <th className="font-semibold">Engagement</th>
                      <th className="font-semibold">Status</th>
                      <th className="font-semibold">Published</th>
                      <th className="font-semibold">Is Boosted</th>

                      <th className="font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userPosts.map((post, index) => (
                      <tr key={post._id || index} className="hover">
                        <td>
                          <div className="flex items-start gap-3">
                            <div className="avatar">
                              <div className="mask mask-squircle w-16 h-16">
                                {post.image && (
                                  <img src={post.image} alt="Post" className="object-cover" />
                                )}
                              </div>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm line-clamp-3">{post.desc}</p>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="text-sm">
                            {post.contest?.title || 'No Contest'}
                          </div>
                        </td>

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
                              <span>{post.engagement || 0} views</span>
                            </div>
                          </div>
                        </td>

                        <td>
                          <div className="flex flex-col gap-1">
                            <div className="badge badge-sm badge-outline">
                              {post.status}
                            </div>
                            {post.el_status && (
                              <div className="badge badge-sm badge-secondary">
                                {post.el_status}
                              </div>
                            )}
                            {post.trending === 1 && (
                              <div className="badge badge-sm badge-error">
                                <TrendingUp size={10} className="mr-1" />
                                Trending
                              </div>
                            )}
                          </div>
                        </td>

                        <td>
                          <div className="text-sm">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </div>
                        </td>

                        <td>
                          <span className={`badge badge-sm ${post.is_boosted ? 'badge-success' : 'badge-secondary'}`}>
                            {post.boost ? 'Boosted' : 'Not Boosted'}
                          </span>
                        </td>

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
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Image size={48} className="text-base-content/30 mb-4" />
                <h3 className="text-lg font-semibold text-base-content/70">No posts found</h3>
                <p className="text-base-content/50">This user hasn't created any posts yet</p>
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
