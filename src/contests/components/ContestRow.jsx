import React from 'react'
import TableCell from '../../components/TableCell'
import { Edit, Eye } from 'lucide-react'
import { Link } from 'react-router'
import { Switch } from '@headlessui/react'
import axios from 'axios'
import { toast } from 'react-toastify'

export default function ContestRow({ item, index }) {


    const [votingEnabled, setVotingEnabled] = React.useState(item.voting_enabled)

    const enableDisableVoting=async(status)=>{
        try {

            // get a confirmation from the user
            if (!window.confirm('Are you sure you want to ' + (status == 1 ? 'enable' : 'disable') + ' voting for this contest?')) {
                return
            }
            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/contests/' + item._id + '/enable-disable-voting', { voting_enabled: status }, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Voting ' + (status == 1 ? 'Enabled' : 'Disabled') + ' Successfully')
                const contest=jsonRes.data
                setVotingEnabled(contest.voting_enabled)
            }
        } catch (error) {
            console.error(error)
            toast.error('Failed to update contest status')
        }
    }


    return (
        <tr key={item._id}>
            <TableCell>
                <div className='flex gap-4'>
                    <img src={item.fimage} className='w-12 h-12 rounded' />
                    <div>
                        <h4 className='font-semibold'>{item.title}</h4>
                        <div>
                            {item.category?.title}
                        </div>
                    </div>
                </div>
            </TableCell>

            <TableCell>
                {item.no_of_posts}
            </TableCell>

            <TableCell>
                <span className={`px-1 py-1 rounded text-xs uppercase text-white ${item.type == 'free' ? 'bg-green-600' : 'bg-blue-600'}`}>
                    {item.type}
                </span>
            </TableCell>
            <TableCell>{item.status == 1 ? 'Enabled' : 'Disabled'}</TableCell>

             <TableCell>{item.is_over == 1 ? 'Over' : 'Live'}</TableCell>

            <TableCell>
                {
                    item.fcreatedAt
                }
            </TableCell>

             <TableCell>
               <Switch
      checked={votingEnabled}
      onChange={(val)=>{
enableDisableVoting(val ? 1 : 0)
      }}
      className="group inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition data-checked:bg-blue-600"
    >
      <span className="size-4 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-6" />
    </Switch>
            </TableCell>

            <TableCell>
                <div className='flex gap-3'>
                    <Link to={'/contests/' + item._id + '/edit'}>
                        <Edit size={17}></Edit>
                    </Link>

                    <Link to={'/contests/' + item._id}>
                        <Eye size={17}></Eye>
                    </Link>
                </div>
            </TableCell>


        </tr>
    )
}
