import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Users,
  TrendingUp,
  Activity,
  Heart,
  MessageCircle,
  Award,
  Calendar,
  BarChart3,
  PieChart,
  Download,
  RefreshCw,
  Filter
} from 'lucide-react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

export default function UserReport() {
  const [reportData, setReportData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState('30')
  const [refreshing, setRefreshing] = useState(false)

  const fetchReport = async () => {
    try {
      setLoading(true)
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/users-report?period=${period}`,
        {
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token')
          }
        }
      )
      if (response.data.success) {
        setReportData(response.data.data)
      }
    } catch (error) {
      console.error('Error fetching report:', error)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchReport()
  }, [period])

  const handleRefresh = () => {
    setRefreshing(true)
    fetchReport()
  }

  const handleExport = () => {
    if (reportData) {
      const dataStr = JSON.stringify(reportData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = `user-report-${new Date().toISOString().split('T')[0]}.json`
      link.click()
    }
  }

  // Chart configurations
  const userGrowthChartData = {
    labels: reportData?.userGrowth?.map(item => item.month) || [],
    datasets: [
      {
        label: 'New Users',
        data: reportData?.userGrowth?.map(item => item.count) || [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  const genderDistributionData = {
    labels: ['Male', 'Female', 'Other'],
    datasets: [
      {
        data: [
          reportData?.demographics?.maleCount || 0,
          reportData?.demographics?.femaleCount || 0,
          reportData?.demographics?.otherCount || 0
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(34, 197, 94, 0.8)'
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(236, 72, 153)',
          'rgb(34, 197, 94)'
        ],
        borderWidth: 2
      }
    ]
  }

  const ageDistributionData = {
    labels: reportData?.ageDistribution?.map(item => {
      if (item._id === 0) return '0-17'
      if (item._id === 18) return '18-24'
      if (item._id === 25) return '25-34'
      if (item._id === 35) return '35-44'
      if (item._id === 45) return '45-54'
      if (item._id === 55) return '55-64'
      if (item._id === 65) return '65+'
      return 'Unknown'
    }) || [],
    datasets: [
      {
        label: 'Users by Age Group',
        data: reportData?.ageDistribution?.map(item => item.count) || [],
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgb(168, 85, 247)',
        borderWidth: 2
      }
    ]
  }

  const pointsDistributionData = {
    labels: reportData?.pointsDistribution?.map(item => {
      if (item._id === 0) return '0-99'
      if (item._id === 100) return '100-499'
      if (item._id === 500) return '500-999'
      if (item._id === 1000) return '1K-4.9K'
      if (item._id === 5000) return '5K-9.9K'
      if (item._id === 10000) return '10K+'
      return 'Other'
    }) || [],
    datasets: [
      {
        data: reportData?.pointsDistribution?.map(item => item.count) || [],
        backgroundColor: [
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)'
        ]
      }
    ]
  }

  const dailyActiveUsersData = {
    labels: reportData?.dailyActiveUsers?.map(item => item.date) || [],
    datasets: [
      {
        label: 'Daily Active Users',
        data: reportData?.dailyActiveUsers?.map(item => item.count) || [],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }

  const pieChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6 bg-base-100 min-h-screen">
        <div className="flex items-center justify-center py-12">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 bg-base-100 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
            <BarChart3 className="text-primary" size={32} />
            User Analytics Report
          </h1>
          <p className="text-base-content/70 mt-1">
            Comprehensive insights into user behavior and platform engagement
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Period Filter */}
          <div className="form-control">
            <select 
              className="select select-bordered select-sm"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
            >
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
          </div>
          
          {/* Action Buttons */}
          <button 
            className={`btn btn-ghost btn-sm ${refreshing ? 'loading' : ''}`}
            onClick={handleRefresh}
            disabled={refreshing}
          >
            {!refreshing && <RefreshCw size={16} />}
            Refresh
          </button>
          
          <button className="btn btn-primary btn-sm" onClick={handleExport}>
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats shadow">
          <div className="stat">
            <div className="stat-figure text-primary">
              <Users size={24} />
            </div>
            <div className="stat-title">Total Users</div>
            <div className="stat-value text-primary">
              {reportData?.demographics?.totalUsers?.toLocaleString() || 0}
            </div>
            <div className="stat-desc">Registered users</div>
          </div>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-figure text-secondary">
              <Activity size={24} />
            </div>
            <div className="stat-title">Active Users</div>
            <div className="stat-value text-secondary">
              {reportData?.activityMetrics?.activeUsers?.toLocaleString() || 0}
            </div>
            <div className="stat-desc">Users with login activity</div>
          </div>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-figure text-accent">
              <Award size={24} />
            </div>
            <div className="stat-title">Total Points</div>
            <div className="stat-value text-accent">
              {reportData?.demographics?.totalPoints?.toLocaleString() || 0}
            </div>
            <div className="stat-desc">Points distributed</div>
          </div>
        </div>

        <div className="stats shadow">
          <div className="stat">
            <div className="stat-figure text-info">
              <Heart size={24} />
            </div>
            <div className="stat-title">Engagement</div>
            <div className="stat-value text-info">
              {reportData?.engagementStats?.totalReactions?.toLocaleString() || 0}
            </div>
            <div className="stat-desc">Total reactions</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <TrendingUp className="text-primary" size={20} />
              User Growth Trend
            </h2>
            <div className="h-64">
              <Line data={userGrowthChartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Gender Distribution */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <PieChart className="text-secondary" size={20} />
              Gender Distribution
            </h2>
            <div className="h-64">
              <Doughnut data={genderDistributionData} options={pieChartOptions} />
            </div>
          </div>
        </div>

        {/* Age Distribution */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <BarChart3 className="text-accent" size={20} />
              Age Distribution
            </h2>
            <div className="h-64">
              <Bar data={ageDistributionData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Points Distribution */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <Award className="text-warning" size={20} />
              Points Distribution
            </h2>
            <div className="h-64">
              <Pie data={pointsDistributionData} options={pieChartOptions} />
            </div>
          </div>
        </div>
      </div>

      {/* Daily Active Users */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body">
          <h2 className="card-title flex items-center gap-2">
            <Activity className="text-success" size={20} />
            Daily Active Users (Last 30 Days)
          </h2>
          <div className="h-64">
            <Line data={dailyActiveUsersData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Top Users and Recent Registrations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Users by Points */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <Award className="text-primary" size={20} />
              Top Users by Points
            </h2>
            <div className="space-y-3">
              {reportData?.topUsersByPoints?.slice(0, 5).map((user, index) => (
                <div key={user._id} className="flex items-center gap-3 p-3 bg-base-100 rounded-lg">
                  <div className="badge badge-primary">{index + 1}</div>
                  <div className="avatar">
                    <div className="w-10 h-10 rounded-full">
                      {user.image ? (
                        <img src={user.image} alt={user.name} />
                      ) : (
                        <div className="bg-primary/10 w-full h-full flex items-center justify-center">
                          <Users size={16} className="text-primary" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-sm text-base-content/70">@{user.username}</div>
                  </div>
                  <div className="badge badge-accent">{user.points} pts</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Registrations */}
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body">
            <h2 className="card-title flex items-center gap-2">
              <Calendar className="text-secondary" size={20} />
              Recent Registrations
            </h2>
            <div className="space-y-3">
              {reportData?.recentRegistrations?.slice(0, 5).map((user) => (
                <div key={user._id} className="flex items-center gap-3 p-3 bg-base-100 rounded-lg">
                  <div className="avatar">
                    <div className="w-10 h-10 rounded-full">
                      {user.image ? (
                        <img src={user.image} alt={user.name} />
                      ) : (
                        <div className="bg-secondary/10 w-full h-full flex items-center justify-center">
                          <Users size={16} className="text-secondary" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{user.name}</div>
                    <div className="text-sm text-base-content/70">@{user.username}</div>
                  </div>
                  <div className="text-sm text-base-content/70">{user.createdAt}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-base-200 shadow-lg">
          <div className="card-body text-center">
            <h3 className="card-title justify-center">
              <MessageCircle className="text-info" size={20} />
              Engagement
            </h3>
            <div className="stats stats-vertical">
              <div className="stat">
                <div className="stat-title">Total Comments</div>
                <div className="stat-value text-sm">
                  {reportData?.engagementStats?.totalComments?.toLocaleString() || 0}
                </div>
              </div>
              <div className="stat">
                <div className="stat-title">Avg per Post</div>
                <div className="stat-value text-sm">
                  {reportData?.engagementStats?.avgCommentsPerPost || 0}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 shadow-lg">
          <div className="card-body text-center">
            <h3 className="card-title justify-center">
              <Users className="text-success" size={20} />
              Network
            </h3>
            <div className="stats stats-vertical">
              <div className="stat">
                <div className="stat-title">Total Follows</div>
                <div className="stat-value text-sm">
                  {reportData?.followStats?.totalFollows?.toLocaleString() || 0}
                </div>
              </div>
              <div className="stat">
                <div className="stat-title">Active Followers</div>
                <div className="stat-value text-sm">
                  {reportData?.followStats?.uniqueFollowers?.toLocaleString() || 0}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 shadow-lg">
          <div className="card-body text-center">
            <h3 className="card-title justify-center">
              <Award className="text-warning" size={20} />
              Points System
            </h3>
            <div className="stats stats-vertical">
              <div className="stat">
                <div className="stat-title">Average Points</div>
                <div className="stat-value text-sm">
                  {reportData?.demographics?.avgPoints || 0}
                </div>
              </div>
              <div className="stat">
                <div className="stat-title">Average Age</div>
                <div className="stat-value text-sm">
                  {reportData?.demographics?.avgAge || 0}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Report Footer */}
      <div className="card bg-base-300 shadow-lg">
        <div className="card-body text-center">
          <p className="text-base-content/70">
            Report generated on {reportData?.reportGenerated} • Period: {reportData?.period}
          </p>
        </div>
      </div>
    </div>
  )
}
