import React from 'react'
import { useForm } from 'react-hook-form'
import InputLabel from '../components/InputLabel'
import TextBox from '../components/TextBox'
import Select from '../components/Select'
import PrimaryButton from '../components/PrimaryButton'
import InputError from '../components/InputError'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router'

export default function CreateCoupon() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      coupon_code: '',
      discount: '',
      discount_type: 'flat',
      min_amount: '',
      max_discount: '',
      expiry_date: ''
    }
  })
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        import.meta.env.VITE_BASE_URL+'/admin/coupons',
        data,
        { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } }
      )
      if (response.data.success) {
        toast.success('Coupon created successfully')
        navigate('/coupons')
      } else {
        toast.error('Failed to create coupon')
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className='p-6 space-y-6 bg-base-100 min-h-screen'>
  <div className="bg-white rounded">
      <h1 className='text-xl font-bold px-4 py-4'>Create Coupon</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="p-4">
        <div className="w-full mb-3">
          <InputLabel>Code <span className="text-red-500">*</span></InputLabel>
          <TextBox
            type="text"
            placeholder="Coupon Code"
            {...register('coupon_code', { required: 'This field is required' })}
            className="w-full"
          />
          {errors.coupon_code && <InputError message={errors.coupon_code.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Discount <span className="text-red-500">*</span></InputLabel>
          <TextBox
            type="number"
            placeholder="Discount"
            {...register('discount', { required: 'This field is required' })}
            className="w-full"
          />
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
          <TextBox
            type="number"
            placeholder="Minimum Amount"
            {...register('min_amount', { required: 'This field is required' })}
            className="w-full"
          />
          {errors.min_amount && <InputError message={errors.min_amount.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Max Discount <span className="text-red-500">*</span></InputLabel>
          <TextBox
            type="number"
            placeholder="Max Discount"
            {...register('max_discount', { required: 'This field is required' })}
            className="w-full"
          />
          {errors.max_discount && <InputError message={errors.max_discount.message} />}
        </div>

        <div className="w-full mb-3">
          <InputLabel>Expiry Date <span className="text-red-500">*</span></InputLabel>
          <TextBox
            type="date"
            {...register('expiry_date', { required: 'This field is required' })}
            className="w-full"
          />
          {errors.expiry_date && <InputError message={errors.expiry_date.message} />}
        </div>

        <button 
        className='btn btn-primary'
        disabled={isSubmitting} type="submit">
          Create Coupon
        </button>
      </form>
    </div>
    </div>
  
  )
}
