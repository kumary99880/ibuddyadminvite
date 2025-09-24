
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import PrimaryButton from '../components/PrimaryButton';
import InputLabel from '../components/InputLabel';
import TextBox from '../components/TextBox';
import InputError from '../components/InputError';
import { Editor } from '@tinymce/tinymce-react';
import FileUploader from '../components/FileUploader';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router';

import { toast } from 'react-toastify';
import { LoaderCircle } from 'lucide-react';
import Select from '../components/Select';
// import { HashLoader } from 'react-spinners';

export default function EditVoucher() {
    const { id } = useParams();
    // 
    const navigate = useNavigate();
    const [voucher, setVoucher] = useState(null)
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState(null)
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            title: '',
            description: '',
            image: '',
            referral_link: '',
            code: '',
            price: '',
            discount: '',
            discountType: 'percentage',
            max_discount: '',
            expiryDate: '',


        }
    });




    useEffect(() => {
        getCategory();
    }, [])

    async function getCategory() {
        setIsLoading(true)
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/voucher-categories`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const jsonRes = response.data;

            if (jsonRes.success) {
                setCategory(jsonRes.data);
                setIsLoading(false)
            } else {
                console.warn("Unexpected response structure:", jsonRes);
            }
        } catch (error) {
            console.error("Error fetching categories:", error.response?.data || error.message);
        }
    }

    useEffect(() => {
        if (!id) return;

        (async () => {
            setIsLoading(true)
            try {
                const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/business/vouchers/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                });

                console.log("jhwsgdwsbj", res.data.data)
                if (res.data.success) {
                    setIsLoading(false)
                    const voucher = res.data.data;
                    setVoucher(voucher)
                    reset(voucher);
                    setValue('image', voucher.image);



                }
            } catch (error) {
                console.error('Failed to load voucher:', error);
            }
        })();
    }, [id]);

    async function submit(data) {
        try {
            setIsLoading(true)
            const formData = new FormData();

            for (const key in data) {
                if (key !== 'image') {
                    formData.append(key, data[key]);
                }
            }

            if (data.image && typeof data.image !== 'string') {
                formData.append('image', data.image);
            }
            const url = id
                ? `${import.meta.env.VITE_BASE_URL}/business/vouchers/${id}`
                : null;
            const method = id ? 'put' : null;

            const res = await axios({
                method,
                url,
                data: formData,
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            if (id) {
                console.log("jhwdghqwejd", data)
            }

            toast.success(`Voucher ${id ? 'updated' : null} successfully`)
            navigate(`/vouchers`)
            setIsLoading(false)

        } catch (error) {
            console.error('Error submitting voucher:', error);
        }
    }

    return (
        <>
            {!isLoading ? (
                <div className="relative">

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-4 w-full md:w-[400px] fixed flex-col justify-center items-center hidden md:flex">
                        <h4 className='font-semibold text-xl self-start mb-3'>Preview</h4>
                        <div className='w-[300px] h-[630px] border-4 rounded-xl mb-5 relative bg-[#121212] overflow-hidden'>
                            <div className='h-[60%] from-red-500 to-indigo-700 w-full bg-gradient-to-tr px-4 py-4 flex rounded-xl'>
                                <div className='bg-[#121212] w-full flex flex-col justify-center items-center'>
                                    <div
                                        className='h-20 w-20 rounded-full bg-center bg-contain bg-no-repeat border-white border bg-neutral-200'
                                        style={{
                                            backgroundImage: `url(${watch('image') && typeof watch('image') !== 'string'
                                                ? URL.createObjectURL(watch('image'))
                                                : watch('image')
                                                })`
                                        }}
                                    ></div>
                                    <div className='text-white mt-3 font-semibold'>{watch('title') || 'Title'}</div>
                                    <div className='text-white mt-1 text-sm'>Valid till {watch('expiryDate') || '24 Sep 2025'}</div>
                                    <div className="bg-[#3E5974] py-1.5 px-4 rounded-full mt-2">
                                        <p className="text-white text-xs">Electronics</p>
                                    </div>
                                </div>
                            </div>
                            <div className='text-white mt-2 px-2 text-sm overflow-y-auto h-[40%]'>
                                {watch('description') === ''
                                    ? <div className='mt-4 text-center'>Voucher Description</div>
                                    : <div dangerouslySetInnerHTML={{ __html: watch('description') }}></div>}
                            </div>
                            <div className='bg-[#121212] absolute bottom-4 left-4 right-4'>
                                <PrimaryButton className='w-full flex items-center justify-center rounded-2xl'>
                                    Redeem Offer
                                </PrimaryButton>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden w-full pl-0 md:pl-[450px]">
                        <h4 className='font-semibold text-xl mb-3'>
                            {id ? 'Edit' : 'Create'} Voucher
                        </h4>

                        <form className='bg-white p-4' onSubmit={handleSubmit(submit)}>
                            <div className='mb-3'>
                                <InputLabel required>Title</InputLabel>
                                <TextBox className='w-full' placeholder='Title' {...register('title', { required: 'Title is required' })} />
                                <InputError message={errors.title?.message} />
                            </div>

                            <div className='mb-3'>
                                <InputLabel required>Price</InputLabel>
                                <TextBox className='w-full' placeholder='price' {...register('price', { required: 'Price is required' })} />
                                <InputError message={errors.price?.message} />
                            </div>

                            <div className='mb-3'>
                                <InputLabel required>Image</InputLabel>

                                {voucher &&
                                    <FileUploader
                                        onChange={(file) => setValue('image', file)}
                                        defImage={voucher?.image}
                                    />

                                }

                                <InputError message={errors.image?.message} />
                            </div>


                            <div className='mb-3'>


                                <div className='flex items-center justify-between'>
                                    <InputLabel required>Code</InputLabel>
                                    <span
                                        onClick={() => setValue('code', Math.random().toString(36).substring(2, 10).toUpperCase())}
                                        className='text-xs text-[#CE0058] cursor-pointer'>
                                        Auto Generate
                                    </span>
                                </div>
                                <TextBox className='w-full' placeholder='Code' {...register('code', { required: 'Code is required' })} />
                                <InputError message={errors.code?.message} />
                            </div>

                            <div className='flex-1'>
                                <InputLabel required>Category</InputLabel>
                                <Select
                                    {...register('voucherCategory', {
                                        required: 'Category is required',
                                    })}
                                >
                                    <option value=''>Select a category</option>

                                    {category?.map((item, index) => (
                                        <option key={index} value={item._id}>
                                            {item.title}
                                        </option>
                                    ))}

                                </Select>
                                <InputError message={errors.voucherCategory?.message} />



                            </div>

                            <div className='mb-3 flex items-center gap-5'>
                                <div className='flex-1'>
                                    <InputLabel required>Discount</InputLabel>
                                    <div className='relative'>
                                        <TextBox
                                            className='w-full'
                                            placeholder='Discount'
                                            {...register('discount', {
                                                required: 'Discount is required',
                                                pattern: { value: /^[0-9]+$/, message: 'Must be a number' },
                                                min: { value: 1, message: 'Greater than 0' }
                                            })}
                                        />
                                        <select
                                            {...register('discountType')}
                                            className='absolute right-0 h-12 bg-transparent text-sm text-[#CE0058] focus:outline-none'
                                        >
                                            <option value="percentage">%</option>
                                            <option value="flat">Rs</option>
                                        </select>
                                    </div>
                                    <InputError message={errors.discount?.message} />
                                </div>

                                <div className='flex-1'>
                                    <InputLabel required>Max Discount</InputLabel>
                                    <TextBox
                                        className='w-full'
                                        placeholder='Max Discount'
                                        {...register('max_discount', {
                                            required: 'Max Discount is required',
                                            pattern: { value: /^[0-9]+$/, message: 'Must be a number' },
                                            min: { value: 1, message: 'Greater than 0' }
                                        })}
                                    />
                                    <InputError message={errors.max_discount?.message} />
                                </div>
                            </div>

                            <div className='mb-3'>
                                <InputLabel required>Expiry Date</InputLabel>
                                <TextBox
                                    type='date'
                                    // min={new Date().toISOString().split('T')[0]}
                                    className='w-full'
                                    {...register('expiryDate', {
                                        required: 'Expiry Date is required',

                                    })}
                                />
                                <InputError message={errors.expiryDate?.message} />
                            </div>

                            <div className='mb-3'>
                                <InputLabel required>Referral Link</InputLabel>
                                <TextBox
                                    className='w-full'
                                    placeholder='Referral Link'
                                    {...register('referral_link', {
                                        required: 'Referral Link is required',
                                        pattern: {
                                            value: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
                                            message: 'Enter a valid URL'
                                        }
                                    })}
                                />
                                <InputError message={errors.referral_link?.message} />
                            </div>

                            <div className='mb-3'>
                                <InputLabel required>Description</InputLabel>
                                <Editor
                                    onEditorChange={(content) => setValue('description', content)}
                                    value={watch('description')}
                                    tinymceScriptSrc={'/vendors/tinymce/tinymce.min.js'}
                                    init={{
                                        branding: false,
                                        menubar: false,
                                        plugins: 'lists',
                                        toolbar: 'undo redo | bold italic | alignleft aligncenter alignright | bullist numlist',
                                        content_style: 'body { font-family:Poppins,Arial,sans-serif; }'
                                    }}
                                />
                                <InputError message={errors.description?.message} />
                            </div>



                            <button type="submit" className=" mt-4 flex btn btn-primary justify-center items-center gap-2">
                                {isLoading
                                    ? 'Please wait...'
                                    :
                                    "Update Voucher"
                                }
                                {isLoading && <LoaderCircle className="animate-spin h-5 w-5 text-white" />}
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className='flex justify-center items-center min-h-[750px]'>
                    <span className="loading loading-dots loading-xs"></span>
                    {/* <HashLoader   color="#DE3163" size={50} /> */}
                </div>
            )}
        </>
    );
}
