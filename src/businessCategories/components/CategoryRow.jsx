import React from 'react'
import TableCell from '../../components/TableCell'
import PrimaryButton from '../../components/PrimaryButton'
import Modal from '../../components/Modal'
import EditCategoryForm from './EditCategoryForm'
import { Edit } from 'lucide-react'

export default function CategoryRow({ category, index ,onChange}) {

    const [showEditModal, setShowEditModal] = React.useState(false)
    return (
        <><tr key={category.id || index}>
            <TableCell>{index + 1}</TableCell>
            <TableCell>{category.title}</TableCell>
            <TableCell>
                <Edit size={17} className='cursor-pointer' onClick={() => {
                    setShowEditModal(true)
                }
                } />
            </TableCell>
        </tr>
            <Modal show={showEditModal} onClose={() => setShowEditModal(false)}>
                <div className="bg-white p-4">
                    <h3 className="font-semibold">Edit category</h3>
                    <EditCategoryForm
                        category={category}
                        onEdit={()=>{
                            setShowEditModal(false)
                            onChange()
                        }}
                    />
                </div>
            </Modal>
        </>
    )
}
