import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import TableCell from '../components/TableCell'
import WinnerRow from './components/WinnerRow'
import TableHead from '../components/TableHead'
import { Switch } from '@headlessui/react'
import { toast } from 'react-toastify'

export default function ContestDetails() {
    const { id } = useParams()
    const [contest, setContest] = useState(null)
    const [brands, setBrands] = useState(null)
    const [loading, setLoading] = useState(false)
    const [showCreateModal, setShowCreateModal] = useState(false)

    const getContest = () => {
        setLoading(true)
        axios.get(import.meta.env.VITE_BASE_URL+'/admin/contests/' + id, {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContest(res.data.data)
            setLoading(false)
        }).catch(err => {
            console.error(err)
            toast.error('Failed to fetch contest details')
            setLoading(false)
        })
    }

    const enableDisableContest = async(status) => {
        try {
            // get a confirmation from the user
            if (!window.confirm('Are you sure you want to ' + (status == 1 ? 'enable' : 'disable') + ' this contest?')) {
                return
            }
            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/contests/' + contest._id + '/enable-disable-contest', { status: status }, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Contest ' + (status == 1 ? 'Enabled' : 'Disabled') + ' Successfully')
                getContest()
            }
        } catch (error) {
            console.error(error)
            toast.error('Failed to update contest status')
        }
    }

    const enableDisableVoting = async(status) => {
        try {
            // get a confirmation from the user
            if (!window.confirm('Are you sure you want to ' + (status ? 'enable' : 'disable') + ' voting for this contest?')) {
                return
            }
            const response = await axios.post(import.meta.env.VITE_BASE_URL + '/admin/contests/' + contest._id + '/enable-disable-voting', { status: status ? 1 : 0 }, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if (jsonRes.success) {
                toast.success('Voting ' + (status ? 'Enabled' : 'Disabled') + ' Successfully')
                getContest()
            }
        } catch (error) {
            console.error(error)
            toast.error('Failed to update voting status')
        }
    }

    const getBrands = async (page = 1) => {
        try {
            const response = await axios.get(import.meta.env.VITE_BASE_URL+'/admin/gift-card-brands?page='+page, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            if(jsonRes.success) {
                setBrands(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
            toast.error('Failed to fetch brands')
        }
    }

    useEffect(() => {
        getContest()
        getBrands()
    }, [])

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        )
    }

    if (!contest) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">No contest data found</p>
            </div>
        )
    }

    return (
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="bg-white shadow-md rounded-lg overflow-hidden mb-8">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
                    <h1 className="text-xl font-semibold text-white">{contest.title}</h1>
                </div>
                
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contest Information</h3>
                            
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <span className="font-medium text-gray-700">Contest Status</span>
                                    <Switch
                                        checked={contest.status == 1}
                                        onChange={(val) => enableDisableContest(val ? 1 : 0)}
                                        className={`${contest.status == 1 ? 'bg-green-600' : 'bg-gray-300'} 
                                            relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                                    >
                                        <span className="sr-only">Enable or disable contest</span>
                                        <span 
                                            className={`${contest.status == 1 ? 'translate-x-6' : 'translate-x-1'} 
                                                inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} 
                                        />
                                    </Switch>
                                </div>
                                
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <span className="font-medium text-gray-700">Voting Status</span>
                                    <Switch
                                        checked={contest.voting_enabled || false}
                                        onChange={(val) => enableDisableVoting(val)}
                                        className={`${contest.voting_enabled ? 'bg-green-600' : 'bg-gray-300'} 
                                            relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none`}
                                    >
                                        <span className="sr-only">Enable or disable voting</span>
                                        <span 
                                            className={`${contest.voting_enabled ? 'translate-x-6' : 'translate-x-1'} 
                                                inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} 
                                        />
                                    </Switch>
                                </div>
                                
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h4 className="font-medium text-gray-700 mb-2">Small Description</h4>
                                    <p className="text-gray-600">{contest.small_description}</p>
                                </div>
                                
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h4 className="font-medium text-gray-700 mb-2">Full Description</h4>
                                    <div className="prose max-w-none text-gray-600" dangerouslySetInnerHTML={{ __html: contest.description }}></div>
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contest Media</h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Main Image</h4>
                                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                                        <img src={contest.image} className="w-full h-auto object-cover" alt={contest.title} />
                                    </div>
                                </div>
                                
                                <div>
                                    <h4 className="font-medium text-gray-700 mb-2">Featured Image</h4>
                                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                                        <img src={contest.fimage} className="w-full h-auto object-cover" alt={`${contest.title} featured`} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white shadow-md rounded-lg overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-pink-700 px-6 py-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white">Contestants</h2>
                    <span className="bg-white text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                        {contest.posts?.length || 0} Entries
                    </span>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Post</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Winner</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Likes</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gift Card Code</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prize Amount</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand</TableHead>
                                <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</TableHead>
                            </tr>
                        </thead>

                        <tbody className="bg-white divide-y divide-gray-200">
                            {contest.posts && contest.posts.length > 0 ? (
                                contest.posts.map((item, index) => (
                                    <WinnerRow
                                        key={item._id || index}
                                        contest={contest}
                                        giftCardBrands={brands}
                                        item={item} 
                                        index={index}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="px-6 py-4 text-center text-sm text-gray-500">
                                        No contestants found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

