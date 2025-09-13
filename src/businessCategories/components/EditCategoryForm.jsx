import React from 'react'
import { useForm } from 'react-hook-form'
import InputLabel from '../../components/InputLabel'
import TextBox from '../../components/TextBox'
import PrimaryButton from '../../components/PrimaryButton'
import { toast } from 'react-toastify'
import axios from 'axios'

export default function  EditCategoryForm({ category, onEdit }) {
  const { register, handleSubmit,  formState: { errors, isSubmitting } } = useForm({
    defaultValues: { title: category?.title || '' }
  })

  const submit = async (data) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BASE_URL}/admin/business-categories/${category._id}`,
        data,
        { headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token')
            } }
        )
        const jsonRes = response.data
        if (jsonRes.success) {
          toast.success('Category updated successfully')
          onEdit()
        } else {
          toast.error(jsonRes.message)
        }
    } catch (error) {
        console.error(error)
        toast.error('Something went wrong')
        }

  }

  return (
    <form onSubmit={handleSubmit(submit)}>
      <div className="mb-3">
        <InputLabel>Title</InputLabel>
        <TextBox
          type="text"
          placeholder="Category Title"
          className="w-full border rounded p-2"
          {...register('title', { required: 'Title is required' })}
        />
        {errors.title && <div className="text-red-500">{errors.title.message}</div>}
      </div>
      <button className='btn btn-primary' type="submit" disabled={isSubmitting}>Update</button>
    </form>
  )
}
