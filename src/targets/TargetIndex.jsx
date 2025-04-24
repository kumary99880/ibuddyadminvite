import axios from 'axios'
import React, { useEffect } from 'react'
import { toast } from 'react-toastify'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import Modal from '../components/Modal'
import CreateTargetForm from './components/CreateTargetForm'
import PrimaryButton from '../components/PrimaryButton'
import { Edit, Edit2, Trash } from 'lucide-react'

export default function TargetIndex() {

    const [loading, setLoading] = React.useState(true)
    const [targets, setTargets] = React.useState(null)
    const [showCreateModal, setShowCreateModal] = React.useState(false)
    const getTargets = async () => {
        try {
            setLoading(true)
            const response = await axios.get('https://backend.imergebuddy.com/admin/targets', {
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


    const deleteTarget = async (id) => {
        try {
            setLoading(true)
            const response = await axios.delete('https://backend.imergebuddy.com/admin/targets/' + id, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            }
            )
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success(jsonRes.message)
                getTargets()
            } else {
                toast.error(jsonRes.message)
            }
        } catch (error) {
            toast.error('Something went wrong')
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getTargets()
    }, [])
    return (
        <div>
            <div className='justify-end flex mb-3'>
                <PrimaryButton
                    onClick={() => {
                        setShowCreateModal(true)
                    }
                    }
                >Create new</PrimaryButton>
            </div>
            <div className='bg-white rounded'>
                <table className='w-full'>
                    <thead>
                        <tr>
                            <TableHead>Title</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Target</TableHead>
                            <TableHead>iCoins</TableHead>
                            <TableHead>Created At</TableHead>
                            <TableHead>Actions</TableHead>

                        </tr>
                    </thead>

                    <tbody>
                        {
                            targets && targets.map((target, index) => {
                                return (
                                    <tr key={index}>
                                        <TableCell className=''>{target.title}</TableCell>
                                        <TableCell className=''>{target.type}</TableCell>
                                        <TableCell className=''>{target.target}</TableCell>
                                        <TableCell className=''>{target.icoins}</TableCell>
                                        <TableCell className=''>{target.fcreatedAt}</TableCell>
                                        <TableCell className=''>
                                            <div className='flex gap-2'>
                                                <Edit size={18} className='text-blue-600 cursor-pointer' onClick={() => {  
                                                    window.location.href = '/targets/' + target.id + '/edit'
                                                }}></Edit>
                                              
                                              <Trash size={18} className='text-red-600 cursor-pointer' onClick={() => {  
                                                    deleteTarget(target._id)
                                                }}></Trash>
                                            </div>
                                        </TableCell>

                                    </tr>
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
