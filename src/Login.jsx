import React from 'react'
import InputLabel from './components/InputLabel'
import TextBox from './components/TextBox'
import { useForm } from 'react-hook-form'
import PrimaryButton from './components/PrimaryButton'
import InputError from './components/InputError'
import { toast } from 'react-toastify'
import axios from 'axios'
import useAuth from './contexts/AuthContext'
import { Navigate } from 'react-router'

export default function Login() {

    const {login,loggedIn}=useAuth()

    const {register,handleSubmit,formState: { errors,isSubmitting }}=useForm()

    

    const onSubmit=async(data)=>{
        console.log(data)
        try {
            const response=await axios.post('https://backend.imergebuddy.com/admin/login',data)
            const jsonRes=response.data
            console.log(jsonRes)
            if(jsonRes.success){
                login(jsonRes.token,jsonRes.user._id)
            }else{
                toast.error(jsonRes.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }
  return (
    loggedIn?<Navigate to={'/dashboard'} />:  <div className='h-screen flex justify-center items-center'>
        <div className='w-[500px] bg-white shadow px-8 py-8 rounded-2xl'>
            <h2 className='font-semibold text-xl mb-4'>Login</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                
            <div className='mb-3'>
                <InputLabel>Email</InputLabel>
                <TextBox type='email' {...register('email',{
                    required: 'This field is required',
                    pattern:{
                        value: /^[a-zA-Z0-9+_.-]+@[a-zA-Z0-9.-]+$/,
                        message: 'Invalid email'
                    }
                })}></TextBox>
                { errors.email && <InputError message={errors.email.message}></InputError>}
            </div>

            <div className='mb-3'>
                <InputLabel>Password</InputLabel>
                <TextBox type='password' {...register('password',{
                    required: 'This field is required',
                    minLength:{
                        value: 5,
                        message: 'Password must be at least 5 characters'
                    }
                })}></TextBox>

                { errors.password && <InputError message={errors.password.message}></InputError>}
            </div>

            <PrimaryButton disabled={isSubmitting} type='submit'>Login</PrimaryButton>
                
                </form>
        </div>
    </div>
  )
}
