import React from 'react'
import TableHead from '../components/TableHead'
import { Link, useNavigate, useSearchParams } from 'react-router'
import Modal from '../components/Modal'

import PrimaryButton from '../components/PrimaryButton'
import axios from 'axios'
import { Eye, Menu, Plus, SquarePen } from 'lucide-react'
import TableCell from '../components/TableCell'
import Pagination from '../components/Pagination'


export default function EventsIndex() {

  const [events, setEvents] = React.useState(null)


  const [loading, setLoading] = React.useState(false)
  const navigate = useNavigate()

  const [searchParmas, setSearchParmas] = useSearchParams()

  const getEvents = async (page) => {
    try {
      setLoading(true)
      const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/events?page=' + page, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = response.data
      console.log('events', jsonRes)
      if (jsonRes.success) {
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
    <div className='p-6 space-y-6 bg-base-100 min-h-screen'>

      <div className='bg-white rounded'>

        <div className='flex flex-col md:flex-row items-center space-y-6 md:space-y-0 justify-between p-2 mb-4'>

           <div className="flex gap-4">
          {/* <div className="stat-figure text-primary">
            <Menu size={24} />
          </div> */}
          <div>
            <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
              Events Management
            </h1>
            <p className="text-base-content/70 mt-1">
              Manage and monitor all Events
            </p>
          </div>
        </div>

        
        <div className='flex gap-4'>
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-figure text-primary">
                <Menu size={24} />
              </div>
              <div className="stat-title font-bold">Total Vouchers</div>
              <div className="stat-value text-primary">{events?.totalDocs || 0}</div>
            </div>


          </div>

           <button
            className='btn btn-primary'
            onClick={() => {
              navigate('/events/create')
            }
            }
          >+ Create new Event</button>
        </div>

        
        </div>
        <div className='overflow-x-auto'>
          <table className="table table-zebra">
            <thead className="bg-primary text-primary-content ">
              <tr>
                <TableHead className='font-semibold text-white'>#</TableHead>
                <TableHead className='font-semibold text-white'>Title</TableHead>
                <TableHead className='font-semibold text-white'>User</TableHead>
                <TableHead className='font-semibold text-white'>Created At</TableHead>
                <TableHead className='font-semibold text-white'>No of interests</TableHead>
                <TableHead className='font-semibold text-white'>Status</TableHead>
                <TableHead className='font-semibold text-white'>Action</TableHead>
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
                      <Link href={'/admin/event-intrests?event_id=' + item.id} className='text-blue-600 font-semibold'>
                        {item.no_of_interests}
                      </Link>
                    </TableCell>


                    <TableCell>
                      <div className='flex justify-start'>
                        {item.status == 'Under Review' ?
                          <div className='bg-warning  flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-lg text-white text-xs'>{item.status}</div>
                          : item.status == 'Approved' ?
                            <div className='bg-green-700 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-lg text-white text-xs'>{item.status}</div>
                            :
                            <div className='bg-red-700 flex justify-center items-center text-center px-2 text-nowrap  uppercase py-1 min-w-16 rounded-lg text-white text-xs'>{item.status}</div>}

                      </div>
                    </TableCell>



                    <TableCell>
                      <div className='flex items-center gap-4'>

                        <Link
                          to={`/events/${item._id}`}
                          title="View"
                          className="btn btn-ghost btn-sm text-info hover:bg-info hover:text-info-content"
                        >
                          <Eye size={15}></Eye>
                        </Link>

                        <span
                          title="Edit"
                          className="btn btn-ghost btn-sm text-warning hover:bg-warning hover:text-warning-content"

                          onClick={() => navigate(`/events/${item._id}/edit`)}
                        >
                          <SquarePen size={15} />
                        </span>

                      </div>



                    </TableCell>
                  </tr>
                })
              }
            </tbody>
          </table>
        </div>


        {/* Pagination */}
        {events && events.docs && events.docs.length > 0 && (
          <div className="border-t border-base-300 p-4">
            <Pagination data={events} />
          </div>
        )}

      </div>

    </div>

  )
}
