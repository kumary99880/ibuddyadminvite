import React from 'react'
import TableCell from '../../components/TableCell'
import { Edit } from 'lucide-react'

export default function Variant({variant}) {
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
                setShowModal(true)
            }}
            width={17}></Edit>
    </TableCell>

    
</tr>
  )
}
