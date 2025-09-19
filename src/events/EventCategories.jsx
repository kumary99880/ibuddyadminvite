import axios from 'axios'
import React from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import PrimaryButton from '../components/PrimaryButton'
import Modal from '../components/Modal'
import { useForm } from 'react-hook-form'
import InputLabel from '../components/InputLabel'
import TextBox from '../components/TextBox'
import { toast } from 'react-toastify'

export default function EventCategories() {

    const [cats, setCats] = React.useState([])
    const [loading, setLoading] = React.useState(true)

    const [showCreateModal, setShowCreateModal] = React.useState(false)


    const {register, handleSubmit , formState:{errors,isSubmitting}} = useForm()

    async function onSubmit(data){
        try {
            const response = await axios.post(import.meta.env.VITE_BASE_URL+'/admin/event-categories',data,{
                headers:{
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log(jsonRes)
            if(jsonRes.success){
                setShowCreateModal(false)
                getCategories()
                toast.success('Category created successfully')
            }
        } catch (error) {
            console.log(error)
        }

    }

    const getCategories = async () => {
        try {
            setLoading(true)
            const res = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/event-categories', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = res.data
            console.log(jsonRes)
            setCats(jsonRes.data)
        }
        catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    React.useEffect(() => {
        getCategories()
    }, [])


  return (
    <div className='bg-white'>

        <div className='pt-3  px-4 flex justify-end'>
            <button
            className='btn btn-primary'
             onClick={()=>{
                setShowCreateModal(true)
            }}>+ Create New Category</button>
        </div>
        <table className='w-full table table-zebra mt-2'>
           <thead className='bg-primary '>
            <tr>
                <TableHead className='text-white'>#</TableHead>
                <TableHead className='text-white'>Title</TableHead>

            </tr>
           </thead>

              <tbody>
                    {
                        cats.map((item, index) => {
                            return <tr>
                                <TableCell>{index + 1}</TableCell>
                                <TableCell>{item.title}</TableCell>
                            </tr>
                        })
                    }
                </tbody>
        </table>


        <Modal
        
        show={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        >
            <div className='bg-white p-4'>
                <h3 className='font-semibold'>Create new category</h3>
                
                <form className='mt-3' onSubmit={handleSubmit(onSubmit)}>
                    <div className='mb-3'>
                        <InputLabel>Title</InputLabel>
                        <TextBox type="text" placeholder={'Category Title'} className='w-full border rounded p-2' {...register('title',{required:'Title is required'})} />
                        {errors.title && <div className='text-red-500'>{errors.title.message}</div>}
                    </div>

                    <button className='btn btn-primary' type='submit' disabled={isSubmitting}>Create</button>
                </form>
            </div>
        </Modal>
    </div>
  )
}
