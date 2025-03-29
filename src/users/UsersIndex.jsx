import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { User } from 'lucide-react'
import axios from 'axios'
import Pagination from '../components/Pagination'
import { useSearchParams } from 'react-router'
import { useForm } from 'react-hook-form'
import InputLabel from '../components/InputLabel'
import TextBox from '../components/TextBox'
import Select from '../components/Select'
import PrimaryButton from '../components/PrimaryButton'

export default function UsersIndex() {

  const [users, setUsers] = useState(null)

  const [searchParams, setSearchParams] = useSearchParams()
  const [showDate, setShowDate] = useState(false);

  const [loading, setLoading] = useState(true)
  const getUsers = async () => {
    try {
      setLoading(true)
      var url='https://backend.imergebuddy.com/admin/users'
      url+='?'+searchParams.toString()
      const response = await axios.get(url, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = response.data
      console.log(jsonRes)
      setUsers(jsonRes.data)

    } catch (error) {

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { 
    getUsers()
   }, [searchParams])


  const { register, handleSubmit, watch, setValue,  formState: { errors } } = useForm({
    defaultValues: {
      period: 'All',
      from: '',
      to: '',
      search: ''
    }
  })


  const onSubmit=async (data)=>{
    searchParams.set('page',1)
    searchParams.set('period',data.period)
    searchParams.set('from',data.from)
    searchParams.set('to',data.to)
    searchParams.set('q',data.q)
    setSearchParams(searchParams)
  }
  return (

    <div className="">


      <div className="bg-white overflow-hidden sm:rounded-lg ">


        <form onSubmit={handleSubmit(onSubmit)} className={'py-8 p-4'}>
          <div className='flex justify-center gap-8 mb-3'>




            <div className="flex-1">
              <InputLabel>Date Period</InputLabel>
              <Select className={'w-full'}  name="period" {...register('period')}>
                <option value="All"> All Time </option>

                <option value="Today"> Today </option>
                <option value="Custom"> Custom </option>
              </Select>

              {watch('period')=='Custom' && (
                <div className='flex gap-2 mt-4'>
                  <div className="w-1/2">
                    <InputLabel>From</InputLabel>
                    <TextBox className={'w-full'} type="date"  name="from" {...register('from')}  />
                  </div>
                  <div className="w-1/2">
                    <InputLabel>To</InputLabel>
                    <TextBox className={'w-full'} type="date" name="to"   {...register('to')}/>
                  </div>
                </div>
              )}
            </div>

            <div className='flex-1'>
              <InputLabel>Search</InputLabel>
              <TextBox className={'w-full'}  name="search" placeholder={'Search with name or phone number'}  {...register('q')} />
            </div>
          </div>
          <PrimaryButton type={'submit'}>Submit</PrimaryButton>
        </form>
      </div>


      <div className="bg-white overflow-hidden sm:rounded-lg mt-3">

        <div className="w-full  overflow-y-auto">

          <table className='w-full'>
            <thead>
              <tr>
                <TableHead>Name</TableHead>
                <TableHead>Username</TableHead>

                <TableHead>Phone</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Followers</TableHead>


                <TableHead>Available Points</TableHead>



                <TableHead>Age</TableHead>
                <TableHead>Gender</TableHead>


                <TableHead className={'min-w-32'}>Last Login At</TableHead>
                <TableHead>Last Login IP</TableHead>





                <TableHead className={'min-w-32'}>Joined On</TableHead>

              </tr>
            </thead>
            <tbody >
              {
                loading ? <div></div> : users.docs.map((item, index) => {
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

                    <TableCell>{item.followers_count}</TableCell>


                    <TableCell>{item.points}</TableCell>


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


        </div>
        {!loading && <div className='px-4'>
          <Pagination data={users} />
        </div>}
      </div>
    </div>
  )
}
