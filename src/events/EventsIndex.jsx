import React from 'react'
import TableHead from '../components/TableHead'
import { Link, useNavigate, useSearchParams } from 'react-router'
import axios from 'axios'
import { Eye } from 'lucide-react'
import TableCell from '../components/TableCell'

export default function EventsIndex() {

    const [events, setEvents] = React.useState(null)


    const [loading, setLoading] = React.useState(false)
    const navigate = useNavigate()

    const [searchParmas, setSearchParmas] = useSearchParams()
    const getEvents = async (page) => {
        try {
            setLoading(true)
            const response=await axios.get(import.meta.env.VITE_BASE_URL+'/admin/events?page='+page,{
                headers:{
                    Authorization:'Bearer '+localStorage.getItem('token')
                }
            })
            const jsonRes=response.data
            console.log('events',jsonRes)
            if(jsonRes.success){
                setEvents(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }

    React.useEffect(() => {
        getEvents(searchParmas.get('page') || 1)
    }
        , [searchParmas])

    return (
        <div className='bg-white rounded'>
            <table>
                <thead>
                    <tr>
                        <TableHead>#</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>User</TableHead>

                        <TableHead>Created At</TableHead>

                        <TableHead>No of interests</TableHead>




                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                    </tr>
                </thead>

                <tbody>
                    
                          {
                          events?.docs.map((item, index) => {
                              return <tr>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>
                                  <div className='flex gap-3'>
                                    <img className='rounded h-16 w-16' src={item.image}></img>
                                    <div>
                                      <h4 className='font-semibold'>  {item.title}</h4>
                                      <div className='text-sm'>{item.event_category?.title}</div>
                                    </div>
                                  </div>
                                </TableCell>
              
                                <TableCell>
                                  {item.user?.name}
                                </TableCell>
              
                              
              
                                <TableCell>{item.createdAt}</TableCell>
              
                                <TableCell>
                                  <Link href={'/admin/event-intrests?event_id='+item.id} className='text-blue-600 font-semibold'>
                                  {item.no_of_interests}
                                  </Link>
                                </TableCell>
              
              
                                <TableCell>
                                  <div className='flex justify-start'>
                                    {item.status == 'In Review' ?
                                      <div className='bg-amber-600 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-2xl text-white text-xs'>{item.status}</div>
                                      : item.status == 'live' ?
                                        <div className='bg-sky-700 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-2xl text-white text-xs'>{item.status}</div>
                                        :
                                        <div className='bg-red-700 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-2xl text-white text-xs'>{item.status}</div>}
              
                                  </div>
                                </TableCell>
              
              
              
                                <TableCell>
                                  <div className='flex items-center gap-4'>
              
                                    <Link
                                     to={`/events/${item._id}` }
                                     >
                                      <Eye size={15}></Eye>
                                    </Link>
              
              
                                  </div>
              
                                </TableCell>
                              </tr>
                            })
                          }
                </tbody>
            </table>
        </div>
    )
}
