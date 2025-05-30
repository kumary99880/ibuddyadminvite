import React, { useEffect, useState } from 'react'
import InputLabel from '../components/InputLabel';
import TextBox from '../components/TextBox';
import Select from '../components/Select';
import FileUploader from '../components/FileUploader';

import PrimaryButton from '../components/PrimaryButton';
import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import InputError from '../components/InputError';
import axios from 'axios';
import { useParams } from 'react-router';
import { toast } from 'react-toastify';
import { HexColorInput, HexColorPicker } from 'react-colorful';
import { Editor } from '@tinymce/tinymce-react';

export default function EditContest() {

    const { id } = useParams()

    const [contest, setContest] = useState(null)


    const types = ['free', 'premium']
    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            title: '',
            slug: '',
            description: '',
            what_to_win: '',
            image: null,
            fimage: null,
            small_description: '',
            color: '',
            joining_fee: 0,
            entry_amount: 0,
            type: '',
            no_of_days: 7,
            registration_start_date: new Date().toISOString().split('T')[0],
            registration_end_date: new Date().toISOString().split('T')[0],
            min_participants: '',

        }
    });


    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            formData.append('title', data.title)
            formData.append('slug', data.slug)
            formData.append('description', data.description)
            formData.append('what_to_win', data.what_to_win)
            formData.append('image', data.image)
            formData.append('fimage', data.fimage)
            formData.append('small_description', data.small_description)
            formData.append('color', data.color)
            formData.append('joining_fee', data.joining_fee)

            formData.append('entry_amount', data.entry_amount)
            formData.append('type', data.type)
            formData.append('no_of_days', data.no_of_days)
            formData.append('registration_start_date', data.registration_start_date)
            formData.append('registration_end_date', data.registration_end_date)
            formData.append('min_participants', data.min_participants)

            const response = await axios.put(import.meta.env.VITE_BASE_URL + '/admin/contests/' + id, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })

            const jsonRes = response.data
            console.log(jsonRes)
            if (jsonRes.success) {
                toast.success('Contest updated successfully')
            }
        } catch (error) {
            console.log(error)
        }
    }



    const today = new Date().toISOString().split('T')[0];



    const getContest = async () => {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/contests/' + id, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        })
        const jsonRes = response.data
        setContest(jsonRes.data)
        setValue('title', jsonRes.data.title)
        setValue('slug', jsonRes.data.slug)
        setValue('description', jsonRes.data.description)
        setValue('what_to_win', jsonRes.data.what_to_win)
        setValue('small_description', jsonRes.data.small_description)
        setValue('color', jsonRes.data.color)
        setValue('joining_fee', jsonRes.data.joining_fee)
        setValue('entry_amount', jsonRes.data.entry_amount)
        setValue('type', jsonRes.data.type)
        setValue('no_of_days', jsonRes.data.no_of_days)
        setValue('registration_start_date', jsonRes.data.registration_start_date.split('T')[0])
        setValue('registration_end_date', jsonRes.data.registration_end_date.split('T')[0])
        setValue('min_participants', jsonRes.data.min_participants)

    }


    useEffect(() => {
        getContest()
    }
        , [])

    return (


        contest &&
        <div className="">

            <form onSubmit={handleSubmit(onSubmit)} >
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-4">

                    <div className="w-full mb-3">
                        <InputLabel>Title  <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="text" name="title" placeholder="Title"  {...register('title', { required: 'This field is required' })}></TextBox>
                        {errors.title && <InputError message={errors.title.message} />}
                    </div>

                    <div className="w-full mb-3">
                        <InputLabel>Slug <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="text" name="slug" placeholder="Slug"   {...register('slug', { required: 'This field is required' })}></TextBox>
                        {errors.slug && <InputError message={errors.slug.message} />}

                    </div>

                    <div className="w-full mb-3">
                        <InputLabel>Joining Fee <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="text" name="joining_fee" placeholder="Joining Fee"  {...register('joining_fee', { required: 'This field is required' })}></TextBox>
                        {errors.joining_fee && <InputError message={errors.joining_fee.message} />}
                    </div>

                    <div className="w-full mb-3">
                        <InputLabel>Entry Amount <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="text" name="entry_amount" placeholder="Entry Amount"  {...register('entry_amount', { required: 'This field is required' })}></TextBox>
                        {errors.entry_amount && <InputError message={errors.entry_amount.message} />}
                    </div>


                    <div className="w-full mb-3">
                        <InputLabel>Type <span className="text-red-500">*</span></InputLabel>
                        <Select className={'w-full'} name="type" {...register('type', { required: 'This field is required' })}>
                            <option value="">Select Type</option>
                            {types.map((type) => (
                                <option key={type} value={type}>{type.toUpperCase()}</option>
                            ))}
                        </Select>
                        {errors.type && <InputError message={errors.type.message} />}
                    </div>
                    <div className="mb-3">
                        <InputLabel>Small Description</InputLabel>
                        <TextBox className={'w-full'} type="text" name="small_description" placeholder="Small Description"  {...register('small_description', { required: 'This field is required' })}></TextBox>
                        {errors.small_description && <InputError message={errors.small_description.message} />}
                    </div>





                    <div className='flex gap-5'>
                        <div class="form-group w-full mb-3">
                            <InputLabel >Featured Image (Should be a square image)<span className="text-red-500">*</span> </InputLabel>
                            <FileUploader
                                defImage={contest?.fimage}
                                onChange={(file) => {
                                    setValue('fimage', file)
                                }
                                }

                            />
                        </div>

                        <div class="form-group w-full mb-3">
                            <InputLabel >Hero Image (16:9 ratio) <span className="text-red-500">*</span> </InputLabel>
                            <FileUploader
                                defImage={contest?.image}
                                onChange={(file) => {
                                    setValue('image', file)
                                }
                                }

                            />
                        </div>
                    </div>


                    <div className="mb-3">
                        <InputLabel>Description</InputLabel>
                        <Editor
                            onEditorChange={(a, e) => {
                                setValue('description', a);
                            }}
                            value={watch('description')}
                            tinymceScriptSrc={'/vendors/tinymce/tinymce.min.js'}
                            init={{
                                branding: false,
                                menubar: true,
                                promotion: false,
                                plugins: 'lists',
                                toolbar: 'undo redo | formatselect | ' +
                                    'bold italic | alignleft aligncenter ' +
                                    'alignright alignjustify | bullist numlist outdent indent | fontsizeinput lineheight styles',
                                content_style: 'body { font-family:Poppins,Arial,sans-serif; }'
                            }}
                        >

                        </Editor>
                    </div>





                    <div className="w-full mb-3">
                        <InputLabel>No of Days</InputLabel>
                        <TextBox className={'w-full'} type="number" name="no_of_days" placeholder="No of Days"  {...register('no_of_days', { required: 'This field is required' })}></TextBox>
                        {errors.no_of_days && <InputError message={errors.no_of_days.message} />}
                    </div>

                    <div className="w-full mb-3">
                        <InputLabel>Registration Start Date <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="date" name="registration_start_date" placeholder="Registration Start Date" defaultValue={today}  {...register('registration_start_date', { required: 'This field is required' })}></TextBox>
                        {errors.registration_start_date && <InputError message={errors.registration_start_date.message} />}
                    </div>

                    <div className="w-full mb-3">
                        <InputLabel>Registration End Date <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="date" name="registration_end_date" placeholder="Registration End Date" defaultValue={today}  {...register('registration_end_date', { required: 'This field is required' })}></TextBox>
                        {errors.registration_end_date && <InputError message={errors.registration_end_date.message} />}
                    </div>


                    <div className="w-full mb-3">
                        <InputLabel>Minimum Participants <span className="text-red-500">*</span></InputLabel>
                        <TextBox className={'w-full'} type="number" name="min_participants" placeholder="Minimum Participants"  {...register('min_participants', { required: 'This field is required' })}></TextBox>
                        {errors.min_participants && <InputError message={errors.min_participants.message} />}
                    </div>



                    <div className="mb-3">
                        <InputLabel>Color</InputLabel>
                        <TextBox className={'w-full'} type="text" name="color" placeholder="Color"  {...register('color', { required: 'This field is required' })}></TextBox>
                        <HexColorPicker color={watch('color')} onChange={(e) => {
                            setValue('color', e)
                        }
                    } />

                        {errors.color && <InputError message={errors.color.message} />}
                    </div>


                </div>



                <PrimaryButton type="submit" className='mt-4 mb-4 px-8 flex gap-1 items-center'>  Update <ArrowRight size={18} /> </PrimaryButton>

            </form>

        </div>
    )
}
