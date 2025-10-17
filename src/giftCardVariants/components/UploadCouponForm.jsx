import axios from 'axios'
import React, { useEffect } from 'react'
import InputLabel from '../../components/InputLabel'
import TextBox from '../../components/TextBox'
import Select from '../../components/Select'
import InputError from '../../components/InputError'
import PrimaryButton from '../../components/PrimaryButton'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { Download } from 'lucide-react'

export default function UploadCouponForm({ gift_card_variant_id, onCreate }) {

    const { handleSubmit, register, setValue, reset, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            amount: '',
            gift_card_variant_id: gift_card_variant_id,
            code: ''
        }
    })





    useEffect(() => {
    }, [])

    const onSubmit = async (data) => {
        try {
            const formData = new FormData()
            formData.append('file', data.file[0])
            formData.append('gift_card_brand_id', gift_card_brand_id)
            console.log('formData', formData)
            const response = await axios.post(import.meta.env.VITE_BASE_URL+'/admin/gift-cards/bulk-store', formData, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token'),
                    'Content-Type': 'multipart/form-data'
                }
            })
            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                toast.success('Bulk coupons uploaded successfully')
                reset()

            }
        }
        catch (error) {
            console.error(error)
        }
    }
    return (
        <div className='bg-white rounded pb-4'>

          
            <form onSubmit={handleSubmit(onSubmit)}>

                <div className='mb-4 mt-4'>
                    <InputLabel>Amount</InputLabel>
                  
                    <TextBox

                        type='number'
                        placeholder='Amount'
                        className='border w-full px-2 py-2 rounded border-neutral-300 text-sm'
                        {...register('amount')}
                    />
                    <InputError message={errors.amount?.message} />
                </div>


               
                <div className='mb-4'>
                    <InputLabel>Code</InputLabel>
                    <TextBox
                        type='text'
                        placeholder='Code'
                        className='border w-full px-2 py-2 rounded border-neutral-300 text-sm'
                        {...register('code')}
                    />
                    <InputError message={errors.code?.message} />
                </div>



                <button
                className='btn btn-primary'
                    disabled={isSubmitting}
                    type='submit'>Upload</button>
            </form>
        </div>
    )
}
