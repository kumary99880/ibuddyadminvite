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

export default function UploadBulkCouponForm({}) {

    const { handleSubmit, register, setValue, reset, formState: { errors,isSubmitting } } = useForm({
        defaultValues: {
            file: '',
            gift_card_brand_id:''
        }
    })


    const [brands, setBrands] = React.useState([])



    const getBrands = async (page) => {
        try {
            const response=await axios.get('https://backend.imergebuddy.com/admin/gift-card-brands?page='+page,{
                headers:{
                    Authorization:'Bearer '+localStorage.getItem('token')
                }
            })
            const jsonRes=response.data
            console.log('brands',jsonRes)
            if(jsonRes.success){
                setBrands(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }


    useEffect(() => {
        getBrands(1)
    }, [])

    const onSubmit = async (data) => {
        try {
            const formData=new FormData()
            formData.append('file',data.file[0])
            formData.append('gift_card_brand_id',gift_card_brand_id)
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
                toast.success('Bulk coupons uploaded successfully')
                reset()

            }
        }
        catch (error) {
            console.error(error)
        }
    }
    return (
        <div className='bg-white rounded px-4 py-8'>

<div className='items-center flex justify-between'>
                        <h4 className='font-semibold'>Upload Bulk Coupons</h4>
                        <a
                            target='_blank'
                            href='https://backend.imergebuddy.com/csv/sample-bulk.csv'
                            className=' flex items-center gap-2 text-sm text-blue-600'>
                            <Download size={17}></Download>
                            Download CSV Sample
                        </a>
                    </div>
            <form onSubmit={handleSubmit(onSubmit)}>

            <div className='mb-4 mt-4'>
                    <InputLabel>Brand</InputLabel>
                    <Select
                        {...register('gift_card_brand_id', { required: 'Brand is required' })}
                        onChange={(e) => {
                            setValue('gift_card_brand_id', e.target.value)
                        }}
                    >
                        <option value=''>Select Brand</option>
                        {
                            brands && brands.map((brand) => (
                                <option key={brand.id} value={brand.id}>{brand.title}</option>
                            ))
                        }
                    </Select>
                    <InputError message={errors.gift_card_brand_id?.message} /> 
                </div>


                <div className='mb-4'>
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
                type='submit'>Upload</PrimaryButton>
            </form>
        </div>
    )
}
