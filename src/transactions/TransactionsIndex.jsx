import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { useSearchParams } from 'react-router'
import Pagination from '../components/Pagination'
import { useForm } from 'react-hook-form'
import InputLabel from '../components/InputLabel'
import Select from '../components/Select'
import TextBox from '../components/TextBox'
import PrimaryButton from '../components/PrimaryButton'

export default function NotificationsIndex() {

    const statuses=[ 'all', 'Pending', 'success', 'failure']

    const [transactions, setTransactions] = useState(null)

    const [searchParams, setSearchParams] = useSearchParams()
    const getTransactions = (page) => {
        console.log('getting notifications', localStorage.getItem('token'))
        var url = import.meta.env.VITE_BASE_URL + '/admin/transactions'
        url += '?' + searchParams.toString()

        axios.get(url, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setTransactions(res.data.data)
        }
        )
    }

    useEffect(() => {
        getTransactions(searchParams.get('page') || 1)
    }, [searchParams])


console.log(searchParams.get('q') )

    
      const { register, handleSubmit, watch, setValue,  formState: { errors } } = useForm({
        defaultValues: {
          period:  searchParams.get('period') || 'All',
          from:  searchParams.get('from') || '',
          to:  searchParams.get('to') || '',
          search:  searchParams.get('q') || '',
          status: searchParams.get('status') || 'all'
        }
      })
    
    
      const onSubmit=async (data)=>{
        searchParams.set('page',1)
        searchParams.set('period',data.period)
        searchParams.set('from',data.from)
        searchParams.set('to',data.to)
        searchParams.set('q',data.search)
        searchParams.set('status',data.status)

        setSearchParams(searchParams)
      }


    return (
        <>
            <div className='rounded bg-white px-4 py-2'>
                <h3>Filter Data</h3>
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
                                <InputLabel>Status</InputLabel>
                                <Select className={'w-full'}  name="status" {...register('status')}>
                                    {
                                        statuses.map((item, index) => {
                                            return <option key={index} value={item}>{item.charAt(0).toUpperCase() + item.slice(1)}</option>
                                        }
                                        )
                                    }
                                </Select>
                            </div>
               
                           <div className='flex-1'>
                             <InputLabel>Search</InputLabel>
                             <TextBox className={'w-full'}  name="search" placeholder={'Search with txn id or MIH Pa ID'}  {...register('search')} />
                           </div>
                         </div>
                         <PrimaryButton type={'submit'}>Submit</PrimaryButton>
                       </form>
            </div>
            <div className='rounded bg-white mt-3'>
                <table className='w-full'>
                    <thead>
                        <tr>
                            <TableHead>Txn ID</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>User Phone No</TableHead>

                            <TableHead>Amount</TableHead>
                            <TableHead>Contest</TableHead>
                            <TableHead>MIH Pay #</TableHead>

                            <TableHead>Status</TableHead>


                            <TableHead>Date & Time</TableHead>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            transactions && transactions.docs.map((item, index) => {
                                return <tr key={index}>
                                    <TableCell>
                                        {item.txn_id}
                                    </TableCell>
                                    <TableCell>{item.user?.name}</TableCell>
                                             <TableCell>{item.user?.phone}</TableCell>
                                    <TableCell>Rs.{item.amount}</TableCell>
                                    <TableCell>
                                        {item.contest?.title}
                                    </TableCell>

                                    <TableCell>
                                        {item.mihpayid}
                                    </TableCell>

                                    <TableCell>
                                        <span className={`text-xs uppercase px-2 py-1 rounded ${item.status == 'Pending' ? 'bg-yellow-500 text-white' : item.status == 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                                              {
                                            item.status
                                        }
                                        </span>
                                    </TableCell>

                                    <TableCell>{item.fcreatedAt}</TableCell>
                                </tr>
                            })
                        }
                    </tbody>
                </table>

                {
                    transactions && transactions.docs.length == 0 ? <div className='text-center my-4 text-sm'>No transactions found</div> : null

                }
                {
                    transactions && <div className='px-4'>
                        <Pagination data={transactions} />
                    </div>
                }
            </div>
        </>
    )
}
