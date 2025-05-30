import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableCell from '../components/TableCell'
import TableHead from '../components/TableHead'
import { Link, useSearchParams } from 'react-router'
import { Edit, Eye } from 'lucide-react'
import Pagination from '../components/Pagination'
import ContestRow from './components/ContestRow'

export default function ContestIndex() {
    const [contests, setContests] = useState({})

    const [searchParams,setSearchParams] = useSearchParams()

    const [loading, setLoading] = useState(false)
    const getContests = (page) => {
       try {
        setLoading(true)
        console.log('getting contests',localStorage.getItem('token'))
        axios.get(import.meta.env.VITE_BASE_URL+'/admin/contests?page='+page, {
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
                    <TableHead>Over/Live</TableHead>

                    <TableHead>Created At</TableHead>
                    <TableHead>Voting Enabled</TableHead>

                    <TableHead>Action</TableHead>



                </thead>

                <tbody>
                    {
                       !loading && contests.docs?.map((item, index) => {
                            return <ContestRow key={item._id} item={item} index={index} />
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
