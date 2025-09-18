import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { data, Link, useSearchParams } from 'react-router'
import { Eye, User } from 'lucide-react'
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
  ArcElement,
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
  ArcElement
);





export default function Dashboard() {

  const [posts, setPosts] = useState([])

  const [loading, setLoading] = useState(false)

  const [usersData, setUsersData] = useState(null)

  const [postsData, setPostsData] = useState(null)

  const getUsersChart = async () => {
    try {
      const res = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/users-chart', {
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


  const getPostsPieData = async () => {
    try {
      const res = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/posts-pie-data', {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = res.data
      console.log(jsonRes)
      setPostsData(jsonRes.data)
    } catch (error) {
      alert(error.message)
    }
  }

  const getPosts = async (page) => {
    try {
      setLoading(true)
      const res = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/posts?limit=5&page=' + page, {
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



  const [users, setUsers] = useState(null)


  const getUsers = async (page) => {
    try {
      const response = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/users?page=' + page, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = response.data
      console.log(jsonRes)
      setUsers(jsonRes.data)

    } catch (error) {

    } finally {
    }
  }


  useEffect(() => {
    getPosts(1)
    getUsersChart()
    getPostsPieData()
    getUsers(1)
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

      <div className='flex gap-3 md:flex-row flex-col'>
        <div className="bg-white md:w-2/3 shadow-sm sm:rounded-lg mt-3">

          <div className='px-4 pt-3'>
            <h3 className='font-semibold'>Recently Addded Posts:</h3>
          </div>
          <div className='w-full overflow-y-auto'>
            <table className='w-full table table-zebra'>
              <thead className='bg-primary text-primary-content'>
                <tr>
                  <TableHead className='text-white'>Post</TableHead>
                  <TableHead className='text-white'>User</TableHead>
                  <TableHead className='text-white'>Status</TableHead>
                  <TableHead className='text-white'>Published At</TableHead>
                  <TableHead className='text-white'>Action</TableHead>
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
                            <div className='flex-1'>
                              <div className='flex-1 line-clamp-2'>{item.desc}</div>
                              <div className='text-[#CE0058] font-semibold'>{item.contest?.title}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{item.user?.name}</TableCell>
                        <TableCell>{item.status}</TableCell>

                        <TableCell>{item.createdAt}</TableCell>
                        <TableCell>
                          <Link
                          className='btn btn-ghost  btn-sm text-info hover:bg-info hover:text-info-content' 
                          to={'/posts/' + item._id}>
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

        <div className='bg-white  md:w-1/3 mt-3 rodunded'>
          <div className='px-4 pt-3'>
            <h3 className='font-semibold'>Posts Chart:</h3>
          </div>
          <Pie
            className='w-full mt-5'
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                },
              },
            }}
            data={{
              labels: postsData?.map((item) => item.contest),
              datasets: [
                {
                  data: postsData?.map((item) => item.count),
                  backgroundColor: postsData?.map((item) => item.color),
                  hoverOffset: 4,
                },
              ],
            }}
          ></Pie>
        </div>

      </div>


      <div className='bg-white rounded mt-5'>
        <div className='px-4 pt-3'>
          <h3 className='font-semibold'>Recently Joined Users:</h3>
        </div>
        <div className='w-full overflow-y-auto'>
        <table className='w-full table table-zebra'>
          <thead className='bg-primary text-primary-content'>
            <tr>
              <TableHead className='text-white'>Name</TableHead>
              <TableHead className='text-white'>Username</TableHead>

              <TableHead className='text-white'>Phone</TableHead>
              <TableHead className='text-white'>Email</TableHead>




              <TableHead className={'w-4 text-white'}>Age</TableHead>
              <TableHead className='text-white'>Gender</TableHead>







              <TableHead className={'min-w-32 text-white'}>Joined On</TableHead>

            </tr>
          </thead>
          <tbody >
            {
              users && users.docs.map((item, index) => {
                return <tr>
                  <TableCell>
                    <div className='flex gap-3'>
                      <div className='w-12 h-12 border rounded items-center justify-center flex border-neutral-200'>
                        {item.image != null ? <img src={item.image} className='w-12 h-12  rounded' /> :
                          <User size={20}></User>
                        }
                      </div>
                      <div className='flex-1'>
                        <h4 className='font-semibold'>{item.name}</h4>
                        <div>

                        </div>
                      </div>


                    </div>
                  </TableCell>
                  <TableCell>{item.username}</TableCell>

                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.email}</TableCell>



                  <TableCell>{item.age}</TableCell>
                  <TableCell>{item.gender}</TableCell>





                  <TableCell>{item.createdAt}</TableCell>


                </tr>
              })
            }
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}
