import React from 'react'
import TableCell from '../../components/TableCell'
import { Edit } from 'lucide-react'
import Modal from '../../components/Modal'
import EditVariantForm from './EditVariantForm'

export default function Variant({ variant,onChange }) {

    const [showEditForm, setShowEditForm] = React.useState(false)
    return (
        <tr>


            <TableCell>
                {variant.title}
            </TableCell>








            <TableCell>
                {variant.gift_card_brand?.title}
            </TableCell>

            <TableCell>
                Rs {variant.price}
            </TableCell>

            <TableCell>
                {variant.points}
            </TableCell>
            <TableCell>
                <Edit
                    className='cursor-pointer'
                    onClick={() => {
                        setShowEditForm(true)
                    }}
                    width={17}></Edit>
            </TableCell>




            <Modal
                show={showEditForm}
                onClose={() => {
                    setShowEditForm(false)
                }}
            >
                <div className='px-4 py-4'>
                    <h2 className='mb-2 text-lg font-semibold'>Create new Variant</h2>
                    <EditVariantForm
                        variant={variant}
                        onUpdate={() => {
                            setShowEditForm(false)
                            onChange()
                        }} />
                </div>
            </Modal>

        </tr>



           
       
    )
}
