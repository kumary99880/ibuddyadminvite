import axios from 'axios'
import React, { useEffect } from 'react'
import { useParams } from 'react-router'
import TableCell from '../components/TableCell'
import WinnerRow from './components/WinnerRow'
import TableHead from '../components/TableHead'
import { Switch } from '@headlessui/react'
import { toast } from 'react-toastify'

export default function ContestDetails() {

    const { id } = useParams()
    const [contest, setContest] = React.useState(null)

    const getContest = () => {
        axios.get(import.meta.env.VITE_BASE_URL+'/admin/contests/' + id, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContest(res.data.data)
        })
    }


    const enableDisableContest=async(status)=>{
        try {

            // get a confirmation from the user
            if (!window.confirm('Are you sure you want to ' + (status == 1 ? 'enable' : 'disable') + ' this contest?')) {
                return
            }
            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/contests/' + contest._id + '/enable-disable-contest', { status: status }, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Contest ' + (status == 1 ? 'Enabled' : 'Disabled') + ' Successfully')
                const contest=jsonRes.data
                getContest()
            }
        } catch (error) {
            console.error(error)
            toast.error('Failed to update contest status')
        }
    }




    const [brands, setBrands] = React.useState(null)

    const [loading, setLoading] = React.useState(false)

    const [showCreateModal, setShowCreateModal] = React.useState(false)

    const getBrands = async (page) => {
        try {
            setLoading(true)
            const response=await axios.get(import.meta.env.VITE_BASE_URL+'/admin/gift-card-brands?page='+page,{
                headers:{
                    Authorization:'Bearer '+localStorage.getItem('token')
                }
            })
            const jsonRes=response.data
            console.log('brands',jsonRes)
            if(jsonRes.success){
                setBrands(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }


    useEffect(() => {
        getContest()
        getBrands()
    }, [])

    return (
        contest && <div>
            <div className='bg-white rounded'>
                <table className='w-full'>
                   <tbody>

                    <tr>
                        <TableCell>
                            Enable/Disable
                        </TableCell>


                         <TableCell>
                                       <Switch
                              checked={contest.status==1?true:false}
                              onChange={(val)=>{
                        enableDisableContest(val ? 1 : 0)
                              }}
                              className="group inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition data-checked:bg-blue-600"
                            >
                              <span className="size-4 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-6" />
                            </Switch>
                                    </TableCell>
                    </tr>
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
                   </tbody>
                </table>
            </div>


            <div className='bg-white rounded mt-4'>
                <h3 className='px-4 py-4 font-semibold text-lg'>Contestants</h3>
                <table className='w-full'>
                    <thead>
                        <TableHead>#</TableHead>
                        <TableHead>Post</TableHead>
                        <TableHead>Winner</TableHead>
                        <TableHead>Likes</TableHead>
                        <TableHead>Gift Card Code</TableHead>
                        <TableHead>Prize Amount</TableHead>
                        <TableHead>Brand</TableHead>


                        <TableHead>Action</TableHead>

                    </thead>

                    <tbody>
                        {
                            contest.posts.map((item, index) => {
                                return <WinnerRow
                                contest={contest}
                                giftCardBrands={brands}
                                item={item} index={index}></WinnerRow>
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
