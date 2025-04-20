import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableCell from '../components/TableCell'
import TableHead from '../components/TableHead'
import { Link, useSearchParams } from 'react-router'
import { Edit, Eye } from 'lucide-react'
import Pagination from '../components/Pagination'

export default function ContestIndex() {
    const [contests, setContests] = useState({})

    const [searchParams,setSearchParams] = useSearchParams()

    const [loading, setLoading] = useState(false)
    const getContests = (page) => {
       try {
        setLoading(true)
        console.log('getting contests',localStorage.getItem('token'))
        axios.get('https://backend.imergebuddy.com/admin/contests?page='+page, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContests(res.data.data)
        })
       } catch (error) {
        
       }finally{
        setLoading(false)
       }
    }


    useEffect(() => {
        getContests( searchParams.get('page') || 1)
    }
        , [searchParams])

    return (

        <div className='bg-white w-full overflow-y-auto'>
            <table className='w-full'>
                <thead>
                    <TableHead>Title</TableHead>
                    <TableHead>No of Contestants</TableHead>

                    <TableHead>Type</TableHead>

                    <TableHead>Status</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Action</TableHead>



                </thead>

                <tbody>
                    {
                       !loading && contests.docs?.map((item, index) => {
                            return <tr key={item._id}>
                                <TableCell>
                                    <div className='flex gap-4'>
                                        <img src={item.fimage} className='w-12 h-12 rounded' />
                                        <div>
                                            <h4 className='font-semibold'>{item.title}</h4>
                                            <div>
                                                {item.category?.title}
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>

                                <TableCell>
                                    {item.no_of_posts}
                                </TableCell>

                                <TableCell>
                                   <span className={`px-1 py-1 rounded text-xs uppercase text-white ${item.type=='free'?'bg-green-600':'bg-blue-600'}`}>
                                   {item.type}
                                   </span>
                                </TableCell>
                                <TableCell>{item.status == 1 ? 'Enabled' : 'Disabled'}</TableCell>

                                <TableCell>
                                    {
                                        item.fcreatedAt
                                    }
                                </TableCell>

                                <TableCell>
                                    <div className='flex gap-3'>
                                        <Link to={'/contests/' + item._id + '/edit'}>
                                            <Edit size={17}></Edit>
                                        </Link>

                                        <Link to={'/contests/' + item._id}>
                                            <Eye size={17}></Eye>
                                        </Link>
                                    </div>
                                </TableCell>


                            </tr>
                        })
                    }
                </tbody>
            </table>

              <div className="px-4">
                      {!loading && <Pagination data={contests} />}
                    </div>
        </div>

    )
}
