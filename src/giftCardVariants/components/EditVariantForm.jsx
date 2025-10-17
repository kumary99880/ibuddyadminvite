import axios from 'axios'
import React, { useEffect } from 'react'
import InputLabel from '../../components/InputLabel'
import TextBox from '../../components/TextBox'
import Select from '../../components/Select'
import InputError from '../../components/InputError'
import PrimaryButton from '../../components/PrimaryButton'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

export default function EditVariantForm({ onUpdate, variant }) {

    const [brands, setBrands] = React.useState(null)

    console.log(variant)
    const getBrands = async (page) => {
        try {
            const response = await axios.get(`https://backend.imergebuddy.com/admin/gift-card-brands?page=${page}`, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                setBrands(jsonRes.data)
                setValue('gift_card_brand_id', variant.gift_card_brand._id)
            }
        } catch (error) {
            console.error(error)
        }
    }

    const { handleSubmit, register, setValue, watch, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            title: variant?.title || '',
            price: variant?.price || '',
            points: variant?.points || '',
            gift_card_brand_id: variant?.gift_card_brand._id || ''
        }
    })

    useEffect(() => {
        getBrands(1)
    }, [])

    // In case variant is fetched after form initialization
    useEffect(() => {
        if (variant) {
            setValue('title', variant.title)
            setValue('price', variant.price)
            setValue('points', variant.points)
            setValue('gift_card_brand_id', variant.gift_card_brand_id)
        }
    }, [variant, setValue])

    const onSubmit = async (data) => {
        try {
            const response = await axios.put(`https://backend.imergebuddy.com/admin/gift-card-variants/${variant._id}`, data, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                console.log('Variant updated')
                toast.success('Variant updated')
                onUpdate()
            }
        }
        catch (error) {
            console.error(error)
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className='mb-4'>
                    <InputLabel>Title</InputLabel>
                    <TextBox
                        {...register('title', { required: 'Title is required' })}
                        placeholder='Title'
                    />
                    <InputError message={errors.title?.message} />
                </div>

                <div className='mb-4'>
                    <InputLabel>Price</InputLabel>
                    <TextBox
                        {...register('price', { required: 'Price is required' })}
                        placeholder='Price'
                    />
                    <InputError message={errors.price?.message} />
                </div>

                <div className='mb-4'>
                    <InputLabel>Points</InputLabel>
                    <TextBox
                        {...register('points', { required: 'Points is required' })}
                        placeholder='Points'
                    />
                    <InputError message={errors.points?.message} />
                </div>

                <div className='mb-4'>
                    <InputLabel>Brand</InputLabel>
                    <Select
                        {...register('gift_card_brand_id', { required: 'Brand is required' })}
                        className='w-full border border-gray-300 rounded p-2'
                    >
                        <option value=''>Select Brand</option>
                        {
                            brands && brands.map(brand => (
                                <option key={brand._id} value={brand._id}>{brand.title}</option>
                            ))
                        }
                    </Select>
                    <InputError message={errors.gift_card_brand_id?.message} />
                </div>

                <button
                className='btn btn-primary'
                 disabled={isSubmitting} type='submit'>
                    Update
                </button>
            </form>
        </div>
    )
}
