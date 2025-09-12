import axios from 'axios'
import React, { useEffect } from 'react'
import { toast } from 'react-toastify'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import Modal from '../components/Modal'
import CreateTargetForm from './components/CreateTargetForm'
import PrimaryButton from '../components/PrimaryButton'
import { Edit, Edit2, Trash } from 'lucide-react'
import TargetRow from './components/TargetRow'
import Pagination from '../components/Pagination'

export default function TargetIndex() {

    const [loading, setLoading] = React.useState(true)
    const [targets, setTargets] = React.useState(null)
    const [showCreateModal, setShowCreateModal] = React.useState(false)
    const getTargets = async () => {
        try {
            setLoading(true)
            const response = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/targets', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            }
            )
            const jsonRes = response.data
            if (jsonRes.success) {
                setTargets(jsonRes.data)
            } else {
                toast.error(jsonRes.message)
            }
        } catch (error) {
            toast.error('Something went wrong')
        } finally {
            setLoading(false)
        }
    }


    

    useEffect(() => {
        getTargets()
    }, [])
    return (
        <div>
            <div className='justify-end flex mb-3'>
                <button
                className='btn btn-primary'
                    onClick={() => {
                        setShowCreateModal(true)
                    }
                    }
                >Create new</button>
            </div>
            <div className='bg-white rounded'>
               <table className="table table-zebra">
                        <thead className="bg-primary text-white">
                        <tr>
                            <TableHead className='text-white'>Title</TableHead>
                            <TableHead className='text-white'>Type</TableHead>
                            <TableHead className='text-white'>Target</TableHead>
                            <TableHead className='text-white'>iCoins</TableHead>
                            <TableHead className='text-white'>Created At</TableHead>
                            <TableHead className='text-white'>Actions</TableHead>

                        </tr>
                    </thead>

                    <tbody>
                        {
                            targets && targets.map((target, index) => {
                                return (
                                   <TargetRow onChange={()=>{
                                    getTargets()
                                    setShowCreateModal(true)
                                   }} target={target} key={target._id} 
                                   
                                   />
                                )
                            })
                        }
                    </tbody>
                </table>

                {
                    targets && targets.length === 0 && (
                        <div className='text-center py-8'>
                            <p className='text-gray-500 text-sm'>No targets found</p>
                        </div>
                    )
                }


                <Modal
                    show={showCreateModal}
                    onClose={() => {
                        setShowCreateModal(false)
                    }}
                >
                    <div className='p-4'>
                        <h3 className='mb-3 font-semibold text-lg'>Create new target</h3>
                        <CreateTargetForm
                    
                            onCreate={() => {
                                setShowCreateModal(false)
                                getTargets()
                            }}
                        />
                    </div>
                </Modal>
            </div>

           
        </div>
    )
}
