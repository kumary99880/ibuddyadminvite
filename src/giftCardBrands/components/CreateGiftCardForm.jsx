import React from 'react'
import PrimaryButton from '../../components/PrimaryButton';
import InputLabel from '../../components/InputLabel';
import TextBox from '../../components/TextBox';
import InputError from '../../components/InputError';
import FileUploader from '../../components/FileUploader';
import { useForm } from 'react-hook-form';
import axios from 'axios';

export default function CreateGiftCardForm({onCreate}) {

    // create form using useForm hook
const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
        title: '',
        logo: null,
        image: null
    }

});

// handle form submission
const onSubmit = async (data) => {
    try {
        const formData=new FormData()
        formData.append('title',data.title)
        formData.append('logo',data.logo)
        formData.append('image',data.image)
        const response=await axios.post(import.meta.env.VITE_BASE_URL+'/admin/gift-card-brands',formData,{
            headers:{
                'Content-Type':'multipart/form-data',
                Authorization:'Bearer '+localStorage.getItem('token')
            }
        })
        const jsonRes=response.data
        console.log(jsonRes)
        if(jsonRes.success){
            onCreate()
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
                onChange={(file) => {
                    setValue('logo', file)
                }}
            />
            <InputError>{errors.logo?.message}</InputError>
        </div>

        <div className='mb-4'>
            <InputLabel>Image</InputLabel>
            <FileUploader
                onChange={(file) => {
                    setValue('image', file)
                }}
            />
            <InputError>{errors.image?.message}</InputError>
        </div>

        <PrimaryButton
        className='bg-primary hover:bg-primary'
         type='submit'>Create</PrimaryButton>
    </form>
  )
}
