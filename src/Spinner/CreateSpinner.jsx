import React from 'react'
import { useForm } from 'react-hook-form';
import InputLabel from '../components/InputLabel';
import TextBox from '../components/TextBox';
import PrimaryButton from '../components/PrimaryButton';
import FileUploader from '../components/FileUploader';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

export default function CreateSpinner() {


    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();
    const navigate = useNavigate()

    const onSubmit = async (data) => {
        try {


            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/spinners',
                {
                    title: data.title,

                }, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Spinner created successfully')
                navigate('/spinners')
            } else {
                toast.error('Failed to create Spinner')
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
                    <TextBox type='text' placeholder={'Title'} {...register('title', { required: true })} 
                    className='w-full border border-gray-300 rounded p-2' />
                    {errors.title && <div className='text-red-500'>Title is required</div>}
                </div>

              

             

                <PrimaryButton disabled={isSubmitting} type='submit'>Create</PrimaryButton>
            </form>
        </div>
    )
}
