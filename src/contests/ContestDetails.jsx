import axios from 'axios'
import React, { useEffect } from 'react'
import { useParams } from 'react-router'
import TableCell from '../components/TableCell'

export default function ContestDetails() {

    const {id}=useParams()
    const [contest, setContest] = React.useState(null)

    const getContest=()=>{
        axios.get('https://backend.imergebuddy.com/admin/contests/'+id,{
            headers:{
                Authorization:'Bearer '+localStorage.getItem('token')
            }
        }).then(res=>{
            setContest(res.data.data)
        })
    }

    useEffect(()=>{
        getContest()
    },[])

  return (
    contest && <div>
         <div className='bg-white rounded'>
                <table className='w-full'>
                    <tr>
                        <TableCell>Title</TableCell>
                        <TableCell>{contest.title}</TableCell>
                    </tr>
                    <tr>
                        <TableCell>Image</TableCell>
                        <TableCell>
                            <img src={contest.image} className=' w-64 rounded' />
                        </TableCell>
                    </tr>

                    <tr>
                        <TableCell>Featured Image</TableCell>
                        <TableCell>
                            <img src={contest.fimage} className=' w-64 rounded' />
                        </TableCell>
                    </tr>

                    <tr>
                        <TableCell>Small Description</TableCell>
                        <TableCell>
                            {contest.small_description}
                        </TableCell>
                    </tr>

                    <tr>
                        <TableCell>Description</TableCell>
                        <TableCell>
                            <div dangerouslySetInnerHTML={{ __html: contest.description }}></div>
                        </TableCell>
                    </tr>
                </table>
            </div>
    </div>
  )
}
