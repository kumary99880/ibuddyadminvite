import React from 'react'
import TableCell from '../../components/TableCell'
import { Edit, Eye } from 'lucide-react'
import Modal from '../../components/Modal'
import EditVariantForm from './EditVariantForm'
import { Link } from 'react-router'

export default function Variant({ variant,onChange }) {

    const [showEditForm, setShowEditForm] = React.useState(false)
    return (
        <tr>


            <TableCell>
                {variant.title}
            </TableCell>


            <TableCell>
                <img className='h-8' src={variant.gift_card_brand?.image}></img>
            </TableCell>

            <TableCell>
                Rs {variant.price}
            </TableCell>

            <TableCell>
                {variant.points}
            </TableCell>
            <TableCell>
                <div className='flex items-center gap-4'>
                <Edit
                    className='cursor-pointer'
                    onClick={() => {
                        setShowEditForm(true)
                    }}
                    width={17}></Edit>

                    <Link 
                      className="btn btn-ghost  btn-sm text-warning hover:bg-warning hover:text-warning-content"
                    to={`/gift-card-variants/${variant._id}`}>
                    <Eye size={17}></Eye>
                    </Link>
                </div>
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
