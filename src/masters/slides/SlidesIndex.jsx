import React, { useEffect, useState } from 'react'
import PrimaryButton from '../../components/PrimaryButton';
import { Delete, Plus } from 'lucide-react';
import Modal from '../../components/Modal';
import FileUploader from '../../components/FileUploader';
import InputLabel from '../../components/InputLabel';
import TableHead from '../../components/TableHead';
import TableCell from '../../components/TableCell';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import Select from '../../components/Select';

export default function SlidesIndex() {

    const [showModal, setShowModal] = useState(false);
    const [imageError, setImageError] = useState(null);

    const [slides, setSlides] = useState(null);

    const types = ['home', 'offer']


    const getSlides = async () => {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/slides', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        })
        const jsonRes = response.data
        setSlides(jsonRes.data)
    }


    const [contests, setContests] = useState([])


    const getContests = () => {
        console.log('getting contests', localStorage.getItem('token'))
        axios.get(import.meta.env.VITE_BASE_URL + '/admin/contests?pagination=false', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContests(res.data.data.docs)
        })
    }



    useEffect(() => {
        getSlides()
        getContests()
    }, [])


    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            image: null,
            contest_id: '',
            type: ''
        }
    });

    const onSubmit = async (data) => {
        console.log(data)
        try {
            const formData = new FormData();
            formData.append('image', data.image)
            if (data.contest_id) {
                formData.append('contest_id', data.contest_id)

            }
            formData.append('type', data.type)
            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/slides', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })

            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                getSlides()
                setShowModal(false)
                toast.success('Slide added successfully')
            }
        } catch (error) {
            console.log(error)
        }
    }

    const deleteSlide = async (id) => {
        try {
            const response = await axios.delete(import.meta.env.VITE_BASE_URL + '/admin/slides/' + id, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                getSlides()
                toast.success('Slide deleted successfully')
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    return (

        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            <div className=''>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                            App Slides Management
                        </h1>
                        <p className="text-base-content/70 mt-1">
                            Manage and monitor all App Slides
                        </p>
                    </div>

                    <button
                        className='btn btn-primary'
                        onClick={() => {
                            setShowModal(true);
                        }}
                    > <Plus size={16} className='mr-1'></Plus>
                        Add Slide</button>
                </div>



                <Modal
                    show={showModal}
                    maxWidth="lg"
                    title={'Add New Slide'}

                    onClose={() => {
                        setShowModal(false);
                    }}
                >
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-4">
                        <h1 className='text-xl font-bold mb-4'>Create Slide</h1>
                        <form onSubmit={handleSubmit(onSubmit)} >


                            <div className="mb-3">
                                <InputLabel>Image <span className="text-red-500">*</span></InputLabel>
                                <FileUploader
                                    onChange={(val) => {
                                        setValue('image', val)
                                    }}
                                />
                                {imageError && (
                                    <p className="text-red-500 text-sm mt-2">{imageError}</p>
                                )}
                            </div>

                            <div className="mb-3">
                                <InputLabel>Contest</InputLabel>
                                <Select {...register('contest_id')}>
                                    <option value=''>Select Contest</option>
                                    {
                                        contests.map((item) => {
                                            return <option value={item._id}>{item.title}</option>
                                        })
                                    }
                                </Select>
                            </div>

                            <div className="mb-3">
                                <InputLabel>Type</InputLabel>
                                <Select {...register('type', { required: true })}>
                                    <option value=''>Select Type</option>
                                    {
                                        types.map((item) => {
                                            return <option value={item}>{item.toUpperCase()}</option>
                                        }
                                        )
                                    }
                                </Select>
                            </div>


                            <button className='btn btn-primary' type="submit">Add</button>
                        </form>
                    </div>
                </Modal>


            </div>
            {
                slides &&
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <table className='w-full table-zebra'>
                        <thead className='bg-primary text-primary-content'>
                            <tr>
                                <TableHead className="font-semibold text-white">#</TableHead>
                                <TableHead className="font-semibold text-white">Image</TableHead>
                                <TableHead className="font-semibold text-white">Contest</TableHead>
                                <TableHead className="font-semibold text-white">Type</TableHead>
                                <TableHead className="font-semibold text-white">Action</TableHead>

                            </tr>
                        </thead>
                        <tbody>
                            {
                                slides == null ? null : slides.map((item, index) => {
                                    return <tr>
                                        <TableCell>{index + 1}</TableCell>

                                        <TableCell>
                                            <img width={70} src={item.image}></img>
                                        </TableCell>


                                        <TableCell>
                                            {item.contest?.title}
                                        </TableCell>


                                        <TableCell>
                                            <div className='capitalize'>
                                                {item.type}
                                            </div>
                                        </TableCell>




                                        <TableCell>

                                            <button
                                                onClick={() => {
                                                    if (confirm('Are you sure you want to delete it?')) {
                                                        deleteSlide(item._id);
                                                    }
                                                }}
                                                className="px-3 py-1   rounded text-error cursor-pointer  hover:bg-error hover:text-error-content"
                                            >
                                                <Delete className="w-4 h-4" />
                                            </button>

                                           

                                        </TableCell>
                                    </tr>
                                })
                            }
                        </tbody>
                    </table>
                </div>}
        </div>
    )
}
