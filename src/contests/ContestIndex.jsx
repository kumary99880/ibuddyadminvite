import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableCell from '../components/TableCell'
import TableHead from '../components/TableHead'
import { Link } from 'react-router'
import { Edit, Eye } from 'lucide-react'

export default function ContestIndex() {
    const [contests, setContests] = useState([])


    const getContests = () => {
        console.log('getting contests',localStorage.getItem('token'))
        axios.get('https://backend.imergebuddy.com/admin/contests', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContests(res.data.data)
        })
    }


    useEffect(() => {
        getContests()
    }
        , [])

    return (

        <div className='bg-white w-full overflow-y-auto'>
            <table className='w-full'>
                <thead>
                    <TableHead>#</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>No of Contestants</TableHead>

                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>



                </thead>

                <tbody>
                    {
                        contests.map((item, index) => {
                            return <tr>
                                <TableCell>{index + 1}</TableCell>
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
                                <TableCell>{item.status == 1 ? 'Enabled' : 'Disabled'}</TableCell>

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
        </div>

    )
}
