import React from 'react'
import InputLabel from '../../components/InputLabel'
import Select from '../../components/Select'
import { useForm } from 'react-hook-form'
import InputError from '../../components/InputError'
import TextBox from '../../components/TextBox'
import PrimaryButton from '../../components/PrimaryButton'
import { toast } from 'react-toastify'
import axios from 'axios'

export default function CreateTargetForm({ onCreate }) {

    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            title: '',
            type: '',
            target: 50,
            icoins: 10,
            is_brand_ambassador: 0
        }
    })

    const onSubmit = async (data) => {
        try {
            const response = await axios.post(import.meta.env.VITE_BASE_URL+'/admin/targets', data, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Target created successfully')
                onCreate()
            }

        } catch (error) {
            toast.error('Something went wrong')
        }
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>

            <div className='mb-3'>

                <InputLabel>Title</InputLabel>
                <TextBox className={'w-full'} type="text"   {...register('title', { required: 'Title is required' })} />
                <InputError message={errors.title?.message} className="mt-2" />
            </div>

            <div className='mb-3'>
                <InputLabel>Type</InputLabel>
                <Select className={'w-full'}   {...register('type', { required: 'Type is required' })} >
                    <option value=""> Select </option>
                    <option value="voting">Voting </option>
                    <option value="video_upload">Video Upload</option>

                    <option value="followers">Followers</option>

                    <option value="quiz">Quiz</option>


                </Select>

                <InputError message={errors.type?.message} className="mt-2" />
            </div>

            <div className='mb-3'>
                <InputLabel>Target</InputLabel>
                <TextBox className={'w-full'} type="text"   {...register('target', { required: 'Target is required' })} />
                <InputError message={errors.target?.message} className="mt-2" />
            </div>

            <div className='mb-5'>
                <InputLabel>iCoins</InputLabel>
                <TextBox className={'w-full'} type="text"   {...register('icoins', {
                    required: 'iCoins is required'
                })} />
                <InputError message={errors.icoins?.message} className="mt-2" />
            </div>

            <div className='mb-5'>
                <InputLabel>Is Brand Ambassador</InputLabel>
                <Select className={'w-full'}   {...register('is_brand_ambassador', { required: 'Is Brand Ambassador is required' })} >
                    <option value=""> Select </option>
                    <option value="1">Yes</option>
                    <option value="0">No</option>

                </Select>

                <InputError message={errors.is_brand_ambassador?.message} className="mt-2" />
            </div>

            <button className='btn btn-primary' type='submit'>Create</button>
        </form>

    )
}
