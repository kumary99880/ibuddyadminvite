import React from 'react'
import { useState } from 'react'
import EditBrandForm from './EditBrandForm'
import Modal from '../../components/Modal'
import TableCell from '../../components/TableCell'
import { Edit } from 'lucide-react'

export default function GiftCardBrand({ item, index, onEdit }) {

    const [showEditModal, setShowEditModal] = useState(false)

    return (
        <tr>
            <TableCell>{index + 1}</TableCell>
            <TableCell>{item.title}</TableCell>
            <TableCell>
                <img src={item.logo} alt="logo" className='w-10 object-cover' />
            </TableCell>

            <TableCell>
                <img src={item.image} alt="cover" className='w-20 object-cover' />
            </TableCell>

            <TableCell>
                <button
                title='Edit'
                 className='hover:bg-warning rounded px-3 py-2 hover:text-black text-warning'>
                    <Edit size={18} className='cursor-pointer' onClick={() => {
                        setShowEditModal(true
                        )
                    }}></Edit>
                </button>

            </TableCell>



            <Modal
                show={showEditModal}
                onClose={() => {
                    setShowEditModal(false)
                }}
            >
                <div className='px-4 py-4'>
                    <h2 className='mb-2 text-lg font-semibold'>Edit brand - {item.title}</h2>
                    <EditBrandForm brand={item} onEdit={() => {
                        setShowEditModal(false)
                        onEdit()

                    }} />
                </div>
            </Modal>



        </tr>
    )
}
