import React from 'react'
import { useForm } from 'react-hook-form';
import InputLabel from '../components/InputLabel';
import TextBox from '../components/TextBox';
import PrimaryButton from '../components/PrimaryButton';
import FileUploader from '../components/FileUploader';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

export default function CreateNotificaiton() {

   
    const { register, handleSubmit,  setValue, formState: { errors,isSubmitting } } = useForm();
    const navigate=useNavigate()

    const onSubmit = async (data) => {
        try {
            const formData=new FormData()
            formData.append('title',data.title)
            formData.append('body',data.body)
            formData.append('image',data.image)

            const response=await axios.post(import.meta.env.VITE_BASE_URL+'/admin/notifications',formData,{
                headers:{
                    'Content-Type':'multipart/form-data',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes=response.data
            if(jsonRes.success){
                toast.success('Notification created successfully')
                navigate('/notifications')
            }else{
                toast.error('Failed to create notification')
            }

        } catch (error) {
            console.log(error)
        }
    }
    
  return (
    <div className='bg-white rounded'>
        <form onSubmit={handleSubmit(onSubmit)} className='p-4'>
            <div className='mb-4'>
                <InputLabel className='block'>Title</InputLabel>
                <TextBox type='text' placeholder={'Title'} {...register('title', { required: true })} className='w-full border border-gray-300 rounded p-2' />
                {errors.title && <div className='text-red-500'>Title is required</div>}
            </div>

            <div className='mb-4'>
                <InputLabel className='block'>Body</InputLabel>
                <TextBox type='text' placeholder={'Body'} {...register('body', { required: true })} className='w-full border border-gray-300 rounded p-2' />
                {errors.body && <div className='text-red-500'>Body is required</div>}
            </div>

            <div className='mb-4'>
                <InputLabel className='block'>Image</InputLabel>
                <FileUploader
                onChange={(file) => {
                    console.log(file)
                    setValue('image', file)
                }
                }
                ></FileUploader>
                {errors.image && <div className='text-red-500'>Image is required</div>}
            </div>

            <button className='btn btn-primary' disabled={isSubmitting} type='submit'>Create</button>
            </form>
    </div>
  )
}
