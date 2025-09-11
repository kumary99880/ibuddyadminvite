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
import EditCategoryForm from './components/EditCategoryForm'
import CategoryRow from './components/CategoryRow'

export default function CategoriesIndex() {
    const [cats, setCats] = React.useState([])
    const [loading, setLoading] = React.useState(true)
    const [showCreateModal, setShowCreateModal] = React.useState(false)
    const [showEditModal, setShowEditModal] = React.useState(false)
    const [editingCat, setEditingCat] = React.useState(null)
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

    async function onSubmit(data) {
        try {
            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/business-categories', data, {
                headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                setShowCreateModal(false)
                getCategories()
                toast.success('Category created successfully')
            }
        } catch (error) {
            console.error(error)
        }
    }

    async function onEditSubmit(data) {
      try {
        const response = await axios.put(
          `${import.meta.env.VITE_BASE_URL}/admin/business-categories/${editingCat.id}`,
          data,
          { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } }
        )
        if (response.data.success) {
          setShowEditModal(false)
          getCategories()
          toast.success('Category updated successfully')
        }
      } catch (error) {
        console.error(error)
      }
    }

    function openEditModal(item) {
      setShowEditModal(true)
    }

    const getCategories = async () => {
        try {
            setLoading(true)
            const res = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/business-categories', {
                headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
            })
            setCats(res.data.data)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    React.useEffect(() => { getCategories() }, [])

    if (loading) return <div className="p-4">Loading...</div>

    return (
        <div className="bg-white p-4">
            <div className="flex justify-end mb-4">
                <PrimaryButton
                className='bg-primary hover:bg-primary'
                 onClick={() => setShowCreateModal(true)}>Create new category
                 </PrimaryButton>

            </div>
            <table className="w-full">
                <thead className='bg-primary'>
                    <tr>
                        <TableHead className='text-white'>#</TableHead>
                        <TableHead className='text-white'>Title</TableHead>
                        <TableHead className='text-white'>Actions</TableHead>
                    </tr>
                </thead>
                <tbody>
                    {cats.map((item, index) => (
                        <CategoryRow onChange={()=>{
                            getCategories()
                        }} category={item} index={index} />
                    ))}
                </tbody>
            </table>

            <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)}>
                <div className="bg-white p-8">
                    <h3 className="font-bold text-xl ">Create new category</h3>
                    <form className="mt-3" onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-3">
                            <InputLabel>Title</InputLabel>
                            <TextBox type="text" placeholder="Category Title" className="w-full border rounded p-2" {...register('title', { required: 'Title is required' })} />
                            {errors.title && <div className="text-red-500">{errors.title.message}</div>}
                        </div>
                        <PrimaryButton
                        className='bg-primary hover:bg-primary'
                         type="submit" disabled={isSubmitting}>Create</PrimaryButton>
                    </form>
                </div>
            </Modal>
          
        </div>
    )
}
