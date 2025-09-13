import React from 'react'
import FileUploader from '../../components/FileUploader';
import InputLabel from '../../components/InputLabel';
import TextBox from '../../components/TextBox';
import InputError from '../../components/InputError';
import PrimaryButton from '../../components/PrimaryButton';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function EditBrandForm({brand,onEdit}) {
    // create form using useForm hook
const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
        title: brand.title,
        logo: null,
        image: null
    }
});

// handle form submission
const onSubmit = async (data) => {
    try {
        const formData=new FormData()
        formData.append('title',data.title)
        if(data.logo){
            formData.append('logo',data.logo)
        }
        if(data.image){
            formData.append('image',data.image)
        }

        const response=await axios.put(import.meta.env.VITE_BASE_URL+'/admin/gift-card-brands/'+brand._id,formData,{
            headers:{
                'Content-Type':'multipart/form-data',
                Authorization:'Bearer '+localStorage.getItem('token')
            }
        })
        const jsonRes=response.data
        console.log(jsonRes)
        if(jsonRes.success){
            toast.success('Brand updated successfully')
            onEdit()
        }
    } catch (error) {
        console.error(error)
    }
}

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <div className='mb-4'>
            <InputLabel>Title</InputLabel>
            <TextBox
                {...register('title', { required: 'Title is required' })}
                placeholder='Title'
            />
            <InputError>{errors.title?.message}</InputError>
        </div>

        <div className='mb-4'>
            <InputLabel>Logo</InputLabel>
            <FileUploader
            defImage={brand.logo}
                onChange={(file) => {
                    setValue('logo', file)
                }}
            />
            <InputError>{errors.logo?.message}</InputError>
        </div>

        <div className='mb-4'>
            <InputLabel>Image</InputLabel>
            <FileUploader
            defImage={brand.image}
                onChange={(file) => {
                    setValue('image', file)
                }}
            />
            <InputError>{errors.image?.message}</InputError>
        </div>

        <button className='btn btn-primary' type='submit'>Update</button>
    </form>
  )
}
