import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useNavigate } from 'react-router'
import axios from 'axios'
import { toast } from 'react-toastify'
import InputLabel from '../components/InputLabel'
import TextBox from '../components/TextBox'
import Select from '../components/Select'
import PrimaryButton from '../components/PrimaryButton'
import InputError from '../components/InputError'

export default function EditCoupon() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting }, watch } = useForm({
    defaultValues: {
      coupon_code: '', discount: '', discount_type: 'flat', min_amount: '', max_discount: '', expiry_date: ''
    }
  })

  const fetchCoupon = async () => {
    try {
      const res = await axios.get(
        import.meta.env.VITE_BASE_URL + `/admin/coupons/${id}`,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      const data = res.data.data || res.data
      setValue('coupon_code', data.coupon_code)
      setValue('discount', data.discount)
      setValue('discount_type', data.discount_type)
      setValue('min_amount', data.min_amount)
      setValue('max_discount', data.max_discount)
      setValue('expiry_date', new Date(data.expiry_date).toISOString().split('T')[0])
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (formData) => {
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_BASE_URL}/admin/coupons/${id}`,
        formData,
        { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } }
      )
      if (res.data.success) {
        toast.success('Coupon updated successfully')
        navigate('/coupons')
      } else {
        toast.error('Failed to update coupon')
      }
    } catch (err) {
      toast.error(err.message)
    }
  }

  useEffect(() => { fetchCoupon() }, [id])

  if (loading) return null

  return (
    <div className="bg-white rounded">
       <h1 className='text-xl font-bold px-4 py-4'>Edit Coupon</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="p-4">
        <div className="w-full mb-3">
          <InputLabel>Code <span className="text-red-500">*</span></InputLabel>
          <TextBox {...register('coupon_code', { required: 'Required' })} className="w-full" />
          {errors.coupon_code && <InputError message={errors.coupon_code.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Discount <span className="text-red-500">*</span></InputLabel>
          <TextBox type="number" {...register('discount', { required: 'Required' })} className="w-full" />
          {errors.discount && <InputError message={errors.discount.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Discount Type <span className="text-red-500">*</span></InputLabel>
          <Select {...register('discount_type')} className="w-full">
            <option value="flat">Flat</option>
            <option value="percentage">Percentage</option>
          </Select>
        </div>

        <div className="w-full mb-3">
          <InputLabel>Minimum Amount <span className="text-red-500">*</span></InputLabel>
          <TextBox type="number" {...register('min_amount', { required: 'Required' })} className="w-full" />
          {errors.min_amount && <InputError message={errors.min_amount.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Max Discount <span className="text-red-500">*</span></InputLabel>
          <TextBox type="number" {...register('max_discount', { required: 'Required' })} className="w-full" />
          {errors.max_discount && <InputError message={errors.max_discount.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Expiry Date <span className="text-red-500">*</span></InputLabel>
          <TextBox type="date" {...register('expiry_date', { required: 'Required' })} className="w-full" />
          {errors.expiry_date && <InputError message={errors.expiry_date.message} />}
        </div>

        <button
          className='btn btn-primary'
          disabled={isSubmitting} type="submit">Update Coupon</button>
      </form>
    </div>
  )
}
