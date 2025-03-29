import axios from 'axios'
import React, { useEffect } from 'react'
import { useParams } from 'react-router'
import PrimaryButton from '../components/PrimaryButton'
import TableHead from '../components/TableHead'
import Modal from '../components/Modal'
import UploadBulkCouponForm from './components/UploadBulkCouponForm'
import { Download } from 'lucide-react'
import TableCell from '../components/TableCell'
import { toast } from 'react-toastify'

export default function VariantDetail() {

    const { id } = useParams()

    const [variant, setVariant] = React.useState(null)
    const [loading, setLoading] = React.useState(true)

    const [showUploadModal, setShowUploadModal] = React.useState(false)

    const [giftCards, setGiftCards] = React.useState(null)

    const getVariantDetail = async () => {
        try {
            setLoading(true)
            const response = await axios.get('https://backend.imergebuddy.com/admin/gift-card-variants/' + id, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log('variant', jsonRes)
            if (jsonRes.success) {
                setVariant(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }


    const getGiftCards = async (page) => {
        try {
            const response = await axios.get('https://backend.imergebuddy.com/admin/gift-cards?gift_card_variant_id=' + id + '&page=' + page, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log('gift cards', jsonRes)
            if (jsonRes.success) {
                setGiftCards(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }


    useEffect(() => {
        getVariantDetail()
        getGiftCards()
    }
        , [])
    return (
        variant && <div>
            <div className='bg-white rounded p-4 py-8'>
                <div className='flex items-center gap-4 justify-between'>
                    <div className='flex items-center gap-4'>
                        <img className='h-12 bg-black w-12 p-2 rounded-full' src={variant.gift_card_brand?.logo}></img>
                        <div>
                            <h1 className='text-lg font-semibold'>{variant.title}</h1>

                            <p className='text-neutral-600'>Points: {variant.points}</p>
                        </div>
                    </div>

                    <div>
                        <PrimaryButton>
                            Edit
                        </PrimaryButton>
                    </div>


                </div>
            </div>


            <div className='bg-white rounded mt-3 py-8'>
                <div className='flex items-center justify-between px-4'>
                    <h4>Gift Cards</h4>
                    <PrimaryButton onClick={() => {
                        setShowUploadModal(true)
                    }}>Upload Bulk</PrimaryButton>
                </div>

                <table className='w-full'>
                    <thead>
                        <tr>
                            <TableHead>Coupon</TableHead>
                            <TableHead>Uploaded On</TableHead>
                            <TableHead>Bought By</TableHead>


                        </tr>
                    </thead>
                    <tbody>
                        {
                            giftCards &&
                            giftCards.docs.map((giftCard) => (
                                <tr key={giftCard._id} className='border-b'>
                                    <TableCell className=''>
                                        {
                                            giftCard.code
                                        }
                                    </TableCell>
                                    <TableCell className=''>{giftCard.createdAt}</TableCell>
                                    <TableCell className=''>{giftCard.user?.name}</TableCell>

                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>


            <Modal
                show={showUploadModal}
                onClose={() => setShowUploadModal(false)}

            >
                <div className='p-4'>
                    <div className='items-center flex justify-between'>
                        <h4 className='font-semibold'>Upload Bulk Coupons</h4>
                        <a
                            target='_blank'
                            href='https://backend.imergebuddy.com/csv/sample-bulk.csv'
                            className=' flex items-center gap-2 text-sm text-blue-600'>
                            <Download size={17}></Download>
                            Download CSV Sample
                        </a>
                    </div>
                    <UploadBulkCouponForm 
                    gift_card_variant_id={id}
                    onCreate={()=>{
                        toast.success('Gift Cards Created')
                        setShowUploadModal(false)
                    }}
                    />
                </div>
            </Modal>

        </div>
    )
}
