import React from 'react'
import InputLabel from '../components/InputLabel';
import TextBox from '../components/TextBox';
import Select from '../components/Select';
import FileUploader from '../components/FileUploader';

import Editor from 'react-simple-wysiwyg';
import PrimaryButton from '../components/PrimaryButton';
import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import InputError from '../components/InputError';
import axios from 'axios';

export default function CreateContest() {


    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            title: '',
            slug: '',
            description: '',
            what_to_win: '',
            image: null,
            fimage: null,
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

            const response = await axios.post('https://backend.imergebuddy.com/admin/contests', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })

            const jsonRes = response.data
            console.log(jsonRes)
        } catch (error) {
            console.log(error)
        }
    }



    const today = new Date().toISOString().split('T')[0];







    return (


        <div className="">

            <form onSubmit={handleSubmit(onSubmit)} >
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-4">

                    <div className='flex gap-5 mb-3'>
                        <div className="w-full">
                            <InputLabel>Title  <span className="text-red-500">*</span></InputLabel>
                            <TextBox className={'w-full'} type="text" name="title" placeholder="Title"  {...register('title', { required: 'This field is required' })}></TextBox>
                            {errors.title && <InputError message={errors.title.message} />}
                        </div>

                        <div className="w-full">
                            <InputLabel>Slug <span className="text-red-500">*</span></InputLabel>
                            <TextBox className={'w-full'} type="text" name="slug" placeholder="Slug"   {...register('slug', { required: 'This field is required' })}></TextBox>
                            {errors.slug && <InputError message={errors.slug.message} />}

                        </div>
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
                            onChange={(e) => {
                                setValue('description', e.target.value)
                            }}
                            value={watch('description')}
                        >

                        </Editor>
                    </div>

                    <div className="mb-3">
                        <InputLabel>What to win</InputLabel>
                        <Editor
                            onChange={(e) => {
                                setValue('what_to_win', e.target.value)
                            }
                            }

                            value={watch('what_to_win')}

                        >

                        </Editor>
                    </div>

                </div>



                <PrimaryButton type="submit" className='mt-4 mb-4 px-8 flex gap-1 items-center'>  Submit <ArrowRight size={18} /> </PrimaryButton>

            </form>

        </div>
    )
}
