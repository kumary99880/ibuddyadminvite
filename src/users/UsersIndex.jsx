import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { User } from 'lucide-react'
import axios from 'axios'
import Pagination from '../components/Pagination'
import { useSearchParams } from 'react-router'

export default function UsersIndex() {

    const [users,setUsers]=useState(null)

    const [searchParams, setSearchParams] = useSearchParams()

    const [loading, setLoading] = useState(true)
    const getUsers=async(page)=>{
        try {
            setLoading(true)
            const response=await axios.get('https://backend.imergebuddy.com/admin/users?page='+page, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes=response.data
            console.log(jsonRes)
            setUsers(jsonRes.data)
            
        } catch (error) {
            
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{getUsers(searchParams.get('page') || 1)},[searchParams])
  return (
   
    <div className="">

    <div className="bg-white overflow-hidden sm:rounded-lg mt-3">

      <div className="w-full overflow-y-auto">

        <table className='w-full '>
          <thead>
            <tr>
              <TableHead>Name</TableHead>
              <TableHead>Username</TableHead>

              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>

              <TableHead>Available Points</TableHead>


              <TableHead>No of votes</TableHead>

              <TableHead>Age</TableHead>
              <TableHead>Gender</TableHead>


              <TableHead>Last Login At</TableHead>
              <TableHead>Last Login IP</TableHead>





              <TableHead>Joined On</TableHead>

            </tr>
          </thead>
          <tbody >
            {
              loading?<div></div> :users.docs.map((item, index) => {
                return <tr>
                  <TableCell>
                    <div className='flex gap-3'>
                      <div className='w-12 h-12 border rounded items-center justify-center flex border-neutral-200'>
                     { item.image!=null? <img src={item.image} className='w-12 h-12  rounded' />:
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

                  <TableCell>{item.points}</TableCell>

                  <TableCell>{item.no_of_votes}</TableCell>

                  <TableCell>{item.age}</TableCell>
                  <TableCell>{item.gender}</TableCell>


                  <TableCell>{item.login_activity?.createdAt}</TableCell>

                  <TableCell>
                    <a target='_blank' className='text-blue-600' href={`https://whatismyipaddress.com/ip/${item.login_activity?.ip_address}`}>{item.login_activity?.ip_address}</a>
                  </TableCell>



                  <TableCell>{item.createdAt}</TableCell>


                </tr>
              })
            }
          </tbody>
        </table>

      { !loading &&  <div className='px-4'>
            <Pagination data={users} />
        </div>}
      </div>

    </div>
  </div>
  )
}
