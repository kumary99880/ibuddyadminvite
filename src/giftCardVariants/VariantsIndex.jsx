import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead';
import Variant from './components/Variant';
import { toast } from 'react-toastify';
import axios from 'axios';
import Modal from '../components/Modal';
import CreateVariantForm from './components/CreateVariantForm';
import PrimaryButton from '../components/PrimaryButton';
import { Plus } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { useForm } from 'react-hook-form';
import Select from '../components/Select';
import InputLabel from '../components/InputLabel';

export default function VariantsIndex() {

  const [variants, setVariants] = React.useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()


  const getVariants = async () => {
    try {
var url=import.meta.env.VITE_BASE_URL+'/admin/gift-card-variants'
      url+='?'+searchParams.toString()
      const response = await axios.get(url, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = response.data
      console.log('variants', jsonRes)
      if (jsonRes.success) {
        setVariants(jsonRes.data)
      }
    }
    catch (error) {
      console.error(error)
    }
  }



  const [brands, setBrands] = React.useState(null)



  const getBrands = async (page) => {
    try {
      const response = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/gift-card-brands?page=' + page, {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })
      const jsonRes = response.data
      console.log('brands', jsonRes)
      if (jsonRes.success) {
        setBrands(jsonRes.data)
      }
    } catch (error) {
      console.error(error)
    }
  }



  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      brand_id: searchParams.get('brand_id') || '',
    }
  })


  const onSubmit = async (data) => {
    searchParams.set('page', 1)
    searchParams.set('brand_id', data.brand_id)
    setSearchParams(searchParams)
  }



  React.useEffect(() => {
    getBrands(1)
  }
    , [])

  useEffect(() => {
    getVariants(searchParams.get('page') || 1)
  }, [searchParams])
  return (
    <div>

      <div className='flex justify-end'>
        <button
     
          onClick={() => {
            setShowCreateModal(true)
          }}
          className='flex gap-3 items-center btn btn-primary'><Plus width={17} /> Create new variant</button>
      </div>

      <div className='bg-white mt-4'>
        <form onSubmit={handleSubmit(onSubmit)} className={'py-8 p-4'}>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

            <div className="form-control">
              <InputLabel>Gift Card Brand</InputLabel>
              <Select className={'w-full'} name="brand_id" {...register('brand_id')}>
                <option value=""> All Brands</option>

                {
                  brands && brands.map((brand) => (
                    <option value={brand._id} selected={
                      searchParams.get('brand_id') == brand._id
                    }> {brand.title} </option>
                  ))

                }
              </Select>

            </div>

            <button className='btn btn-primary mt-6'>Filter</button>
          </div>
          
        </form>

      </div>
      <div className='bg-white mt-4'>
        <table className='w-full table table-zebra'>
          <thead className='bg-primary text-primary-content'>
            <TableHead className='text-white'>Title</TableHead>
            <TableHead className='text-white'>Brand</TableHead>


            <TableHead className='text-white'>Price</TableHead>
            <TableHead className='text-white'>Points</TableHead>

            <TableHead className='text-white'>Actions</TableHead>


          </thead>

          <tbody>
            {
              variants.map((item, index) => {
                return <Variant onChange={() => {
                  getVariants()
                }} variant={item} index={index}></Variant>;
              })
            }
          </tbody>
        </table>
      </div>


      <Modal
        show={showCreateModal}
        onClose={() => {
          setShowCreateModal(false)
        }}
      >
        <div className='px-4 py-4'>
          <h2 className='mb-2 text-lg font-semibold'>Create new Variant</h2>
          <CreateVariantForm
            onCreate={() => {
              setShowCreateModal(false)
            }} />
        </div>
      </Modal>
    </div>
  )
}
