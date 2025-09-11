import React from 'react'
import InputLabel from '../components/InputLabel';
import TextBox from '../components/TextBox';
import Select from '../components/Select';
import FileUploader from '../components/FileUploader';

import PrimaryButton from '../components/PrimaryButton';
import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import InputError from '../components/InputError';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import { Editor } from '@tinymce/tinymce-react';
export default function CreateContest() {


    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            title: '',
            slug: '',
            description: '',
            what_to_win: '',
            image: null,
            fimage: null,
            joining_fee: 0,
        }
    });

    const navigate=useNavigate()

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            formData.append('title', data.title)
            formData.append('slug', data.slug)
            formData.append('description', data.description)
            formData.append('what_to_win', data.what_to_win)
            formData.append('image', data.image)
            formData.append('fimage', data.fimage)
            formData.append('joining_fee', data.joining_fee)
            formData.append('small_description', data.small_description)

            const response = await axios.post(import.meta.env.VITE_BASE_URL+'/admin/contests', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })

            const jsonRes = response.data
            console.log(jsonRes)
            if(jsonRes.success){
                toast.success('Contest Created SUccessfully')
                navigate('/contests')

            }
        } catch (error) {
            console.log(error)
        }
    }



    const today = new Date().toISOString().split('T')[0];







    return (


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
                            <TextBox className={'w-full'} type="number" name="joining_fee" placeholder="Joining Fee"   {...register('joining_fee', { required: 'This field is required' })}></TextBox>
                            {errors.joining_fee && <InputError message={errors.joining_fee.message} />}
                        </div>



                        <div className="w-full mb-3">
                            <InputLabel>Small Description <span className="text-red-500">*</span></InputLabel>
                            <TextBox className={'w-full'} type="text" name="small_description" placeholder="Small Description"   {...register('small_description', { required: 'This field is required' })}></TextBox>
                            {errors.small_description && <InputError message={errors.small_description.message} />}
                        </div>



                    <div className='flex gap-5'>
                        <div class="form-group w-full mb-3">
                            <InputLabel >Featured Image (Should be a square image)<span className="text-red-500">*</span> </InputLabel>
                            <FileUploader
                                onChange={(file) => {
                                    setValue('fimage', file)
                                }
                                }

                            />
                        </div>

                        <div class="form-group w-full mb-3">
                            <InputLabel >Hero Image (16:9 ratio) <span className="text-red-500">*</span> </InputLabel>
                            <FileUploader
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
                                                       promotion:false,
                                                       plugins: 'lists',
                                                       toolbar: 'undo redo | formatselect | ' +
                                                           'bold italic | alignleft aligncenter ' +
                                                           'alignright alignjustify | bullist numlist outdent indent | fontsizeinput lineheight styles',
                                                       content_style: 'body { font-family:Poppins,Arial,sans-serif; }'
                                                   }}
                                               >
                       
                                               </Editor>
                    </div>



                  

                </div>



                <PrimaryButton type="submit" className='mt-4 bg-primary hover:bg-primary mb-4 px-8 flex gap-1 items-center'>  Submit <ArrowRight size={18} /> </PrimaryButton>

            </form>

        </div>
    )
}
