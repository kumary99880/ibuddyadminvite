import React from 'react'
import TableCell from '../../components/TableCell'
import { Edit, Trash } from 'lucide-react'
import axios from 'axios'
import { toast } from 'react-toastify'

export default function TargetRow({ target,onChange }) {

    const deleteTarget = async (id) => {
            try {
                const response = await axios.delete('https://backend.imergebuddy.com/admin/targets/' + id, {
                    headers: {
                        Authorization: 'Bearer ' + localStorage.getItem('token')
                    }
                }
                )
                const jsonRes = response.data
                if (jsonRes.success) {
                    toast.success(jsonRes.message)
                    onChange()
                } else {
                    toast.error(jsonRes.message)
                }
            } catch (error) {
                toast.error('Something went wrong')
            }
            finally {
            }
        }


    return (
        <tr>
            <TableCell className=''>{target.title}</TableCell>
            <TableCell className=''>{target.type}</TableCell>
            <TableCell className=''>{target.target}</TableCell>
            <TableCell className=''>{target.icoins}</TableCell>
            <TableCell className=''>{target.fcreatedAt}</TableCell>
            <TableCell className=''>
                <div className='flex gap-2'>


                  

                    <Edit size={18} className='text-blue-600 cursor-pointer' onClick={() => {
                        onChange(target)
                    }
                    }></Edit>

<Trash size={18} className='text-red-600 cursor-pointer' onClick={() => {
                        deleteTarget(target._id)
                    }}></Trash>
                </div>
            </TableCell>

        </tr>
    )
}
