import React from 'react'
import TableHead from '../components/TableHead'
import axios from 'axios'
import TableCell from '../components/TableCell'
import PrimaryButton from '../components/PrimaryButton'
import GiftCardBrand from './components/GiftCardBrand'
import { TabGroup } from '@headlessui/react'
import Modal from '../components/Modal'
import CreateGiftCardForm from './components/CreateGiftCardForm'

export default function GiftCardBrandsIndex() {

    const [brands, setBrands] = React.useState(null)

    const [loading, setLoading] = React.useState(false)

    const [showCreateModal, setShowCreateModal] = React.useState(false)

    const getBrands = async (page) => {
        try {
            setLoading(true)
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/gift-card-brands?page=' + page, {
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

    React.useEffect(() => {
        getBrands(1)
    }
        , [])
    return (
        <>
            <div className='flex justify-end mb-3'>
                <PrimaryButton
                    className='bg-primary hover:bg-primary'
                    onClick={() => {
                        setShowCreateModal(true)
                    }}>Create new</PrimaryButton>
            </div>
            <div className='bg-white rounded'>
                <table className='w-full'>
                    <thead className='bg-primary'>
                        <tr>
                            <TableHead className='text-white'>#</TableHead>
                            <TableHead className='text-white'>Title</TableHead>
                            <TableHead className='text-white'>Logo</TableHead>
                            <TableHead className='text-white'>Cover Image</TableHead>
                            <TableHead className='text-white'>Actions</TableHead>


                        </tr>
                    </thead>
                    <tbody>
                        {
                            brands && brands.map((brand, index) => (
                                <GiftCardBrand item={brand} index={index}
                                    onEdit={() => {
                                        getBrands(1)
                                    }}
                                ></GiftCardBrand>
                            ))
                        }
                    </tbody>
                </table>


                <Modal
                    show={showCreateModal}
                    onClose={() => {
                        setShowCreateModal(false)
                    }
                    }>
                    <div className='px-4 py-4'>
                        <h2 className='mb-2 text-xl  font-semibold'>Create new brand</h2>
                        <CreateGiftCardForm onCreate={() => {
                            setShowCreateModal(false)
                            getBrands(1)
                        }}></CreateGiftCardForm>
                    </div>
                </Modal>

            </div>
        </>
    )
}
