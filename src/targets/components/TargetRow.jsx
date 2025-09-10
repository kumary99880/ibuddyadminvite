import React from 'react'
import TableCell from '../../components/TableCell'
import { Edit, Trash } from 'lucide-react'
import axios from 'axios'
import { toast } from 'react-toastify'

export default function TargetRow({ target, onChange }) {

    const deleteTarget = async (id) => {
        try {
            const response = await axios.delete(import.meta.env.VITE_BASE_URL + '/admin/targets/' + id, {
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


 const updateTarget = async (id) => {
        try {
            const response = await axios.put(
                `${import.meta.env.VITE_BASE_URL}/admin/targets/${id}`,
                target, // body me pura target bhejna hai
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            );

            if (response.data.success) {
                toast.success("Target updated successfully");
                onChange(); // parent ko refresh karwana
            } else {
                toast.error(response.data.message || "Failed to update");
            }
        } catch (error) {
            console.log(error.message);
            toast.error('Something went wrong');
        }
    };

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
