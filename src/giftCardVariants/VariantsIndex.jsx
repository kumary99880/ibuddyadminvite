import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead';
import Variant from './components/Variant';
import { toast } from 'react-toastify';
import axios from 'axios';
import Modal from '../components/Modal';
import CreateVariantForm from './components/CreateVariantForm';
import PrimaryButton from '../components/PrimaryButton';
import { Plus } from 'lucide-react';

export default function VariantsIndex() {

  const [variants, setVariants] = React.useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false)


  const getVariants = async () => {
    try {
      const response = await axios.get('https://backend.imergebuddy.com/admin/gift-card-variants', {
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


  useEffect(() => {
    getVariants()
  }, [])
  return (
    <div>

      <div className='flex justify-end'>
        <PrimaryButton
          onClick={() => {
            setShowCreateModal(true)
          }}
          className='flex gap-3 items-center'><Plus width={17} /> Create new variant</PrimaryButton>
      </div>
      <div className='bg-white mt-4'>
        <table className='w-full'>
          <thead>
            <TableHead>Title</TableHead>
            <TableHead>Brand</TableHead>


            <TableHead>Price</TableHead>
            <TableHead>Points</TableHead>

            <TableHead>Actions</TableHead>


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
