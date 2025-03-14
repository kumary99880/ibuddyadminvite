import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { data, Link, useSearchParams } from 'react-router'
import { Eye } from 'lucide-react'
import TableHead from './components/TableHead'
import TableCell from './components/TableCell'


import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);



export default function Dashboard() {

  const [posts, setPosts] = useState([])

  const [loading, setLoading] = useState(false)

  const [usersData, setUsersData] = useState(null)

  const getUsersChart = async () => {
    try {
      const res = await axios.get('https://backend.imergebuddy.com/admin/users-chart', {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = res.data
      console.log(jsonRes)
      setUsersData(jsonRes.data)
    } catch (error) {
      alert(error.message
      )
    }
  }


    const getPosts = async (page) => {
      try {
        setLoading(true)
        const res = await axios.get('https://backend.imergebuddy.com/admin/posts?page=' + page, {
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
      getPosts(1)
      getUsersChart()
    }, [])
    return (
      <div className="">

        <div className='bg-white rounded mb-4 px-4 pb-4'>

          <div className='pt-3'>
            <h3 className='font-semibold'>Users Data:</h3>
          </div>

          <Line
            className='w-full h-64'
            options={{
              responsive: true,
              scales: {
                x: {
                  grid: {
                    display: false,
                  },
                },
                y: {
                  ticks: {
                    stepSize: 200
                  },
                  grid: {
                    display: false
                  }
                }
              },
            }}
            data={{
              labels: usersData?.map((item) => item.month),
              datasets: [
                {
                  data: usersData?.map((item) => item.count),
                  tension: 0.4,
                  label: 'Users',
                  borderColor: '#CE0058',
                  backgroundColor: 'rgba(206, 0, 88, 0.1)',
                  fill: true,
                },
              ],
            }}
          ></Line>
        </div>

        <div className="bg-white shadow-sm sm:rounded-lg mt-3">

          <div className='px-4 pt-3'>
            <h3 className='font-semibold'>Recently Addded Posts:</h3>
          </div>
          <div className='w-full overflow-y-auto'>
            <table className='w-full'>
              <thead>
                <tr>
                  <TableHead>Post</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Contest</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Trending</TableHead>
                  <TableHead>Published At</TableHead>
                  <TableHead>Action</TableHead>
                </tr>
              </thead>
              <tbody>
                {loading
                  ? null
                  : posts.docs?.map((item, index) => {
                    return (
                      <tr key={index}>
                        <TableCell>
                          <div className='flex items-start gap-3'>
                            <div className='w-16 h-16 flex items-center justify-center border border-neutral-200 rounded'>
                              <img className='rounded h-16' src={item.image} alt="" />
                            </div>
                            <div className='flex-1'>{item.desc}</div>
                          </div>
                        </TableCell>
                        <TableCell>{item.user?.name}</TableCell>
                        <TableCell>{item.contest?.title}</TableCell>
                        <TableCell>{item.status}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-block py-1 px-2 text-xs rounded-full text-white ${item.trending == 1 ? 'bg-[#CE0058]' : 'bg-slate-700'
                              }`}
                          >
                            {item.trending == 1 ? 'Trending' : 'Not.Trending'}
                          </span>
                        </TableCell>
                        <TableCell>{item.createdAt}</TableCell>
                        <TableCell>
                          <Link to={'/posts/' + item._id}>
                            <Eye size={17}></Eye>
                          </Link>
                        </TableCell>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    )
  }
