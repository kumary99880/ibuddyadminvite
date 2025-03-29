import axios from 'axios'
import React, { useEffect } from 'react'
import InputLabel from '../../components/InputLabel'
import TextBox from '../../components/TextBox'
import Select from '../../components/Select'
import InputError from '../../components/InputError'
import PrimaryButton from '../../components/PrimaryButton'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

export default function UploadBulkCouponForm({onCreate,gift_card_variant_id}) {






    const { handleSubmit, register, setValue, formState: { errors,isSubmitting } } = useForm({
        defaultValues: {
            file: ''
        }
    })

    useEffect(() => {
    }, [])

    const onSubmit = async (data) => {
        try {
            const formData=new FormData()
            formData.append('file',data.file[0])
            formData.append('gift_card_variant_id',gift_card_variant_id)
            console.log('formData',formData)
            const response = await axios.post('https://backend.imergebuddy.com/admin/gift-cards/bulk-store', formData, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                    'Content-Type': 'multipart/form-data'
                }
            })
            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                onCreate()
            }
        }
        catch (error) {
            console.error(error)
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='mb-4 mt-4'>
                    <InputLabel>File (CSV) *</InputLabel>
                    <input
                        type='file'
                        className='border w-full px-2 py-2 rounded border-neutral-300 text-sm'
                        {...register('file', { required: 'File is required' })}
                    />
                    <InputError message={errors.title?.message} />
                </div>

                

                <PrimaryButton
                disabled={isSubmitting}
                type='submit'>Create</PrimaryButton>
            </form>
        </div>
    )
}
