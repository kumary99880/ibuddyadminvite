// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router'
// import Modal from '../components/Modal'
// import ReactPlayer from 'react-player'
// import TableCell from '../components/TableCell'
// import { Download, Edit } from 'lucide-react'
// import PrimaryButton from '../components/PrimaryButton'
// import { toast } from 'react-toastify'
// import InputLabel from '../components/InputLabel'
// import Select from '../components/Select'
// import TextArea from '../components/TextArea'
// import { Replay } from 'vimond-replay'
// import 'vimond-replay/index.css';
// import HlsjsVideoStreamer from 'vimond-replay/video-streamer/hlsjs';
// import TextBox from '../components/TextBox'
// import { useForm } from 'react-hook-form'
// export default function PostDetails() {

//     const { id } = useParams()

//     const [post, setPost] = useState(null)

//     const [contests, setContests] = useState([])

//     const [showChangeContestModal, setShowChangeContestModal] = useState(false)

//     const [showPostBlockedModal, setShowPostBlockedModal] = useState(false)

//     const [contestId, setContestId] = useState(null)

//     const [changingContest, setChangingContest] = useState(false)

//     const [showRejectModal, setShowRejectModal] = useState(false)

//     const [changingStatus, setChangingStatus] = useState(false)

//     const [reason, setReason] = useState('')


//     const tabs = ['Information', 'Post Blocked']
//     // const tabs = ['Information', 'Review History']

//     const [selTab, setSelTab] = useState(tabs[0])


//     const handleTabClick =(tab)=>{
//         setSelTab(tab)
//         if (tab === 'Post Blocked') {
//             setShowPostBlockedModal(true);
//         }
//     }

//     const { register, errors } = useForm({
//         defaultValues: {
//             blocked_reason: '',
//             isBlocked: 0
//         }
//     })



//     const getContests = () => {
//         console.log('getting contests', localStorage.getItem('token'))
//         axios.get(import.meta.env.VITE_BASE_URL + '/admin/contests?pagination=false', {
//             headers: {
//                 Authorization: 'Bearer ' + localStorage.getItem('token')
//             }
//         }).then(res => {
//             setContests(res.data.data.docs)
//         })
//     }



//     const getPost = async () => {
//         try {
//             const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id, {
//                 headers: {
//                     Authorization: 'Bearer ' + localStorage.getItem('token')
//                 }
//             })
//             const jsonRes = response.data
//             setPost(jsonRes.data)
//         } catch (error) {
//             console.log(error)
//         }
//     }

//     useEffect(() => {
//         getPost()
//         getContests()
//     }, [])


//     return (
//         post && <div>

//             <div>
//                 <div className='rounded flex items-start gap-5'>
//                     <div className='bg-white w-1/2'>
//                         <Replay

//                             options={{

//                                 controls: {
//                                     qualitySelectionStrategy: 'fix-bitrate',
//                                     includeControls: [
//                                         'qualitySelector',
//                                         'playPauseButton',
//                                         'timeline',
//                                         'timeDisplay',
//                                         'volume',
//                                         'fullscreenButton',
//                                     ]
//                                 },
//                             }}
//                             initialPlaybackProps={{ isPaused: true }}
//                             source={post.video_url}>

//                             <HlsjsVideoStreamer />

//                         </Replay>


//                         <div className='mt-5 px-4 mb-5'>
//                             <a href={post.ovideo_url}
//                                 target='_blank'
//                                 className='mt-3 flex items-center gap-3 hover:text-blue-600 duration-300'>
//                                 <Download size={17} />
//                                 Download Video</a>
//                         </div>
//                     </div>

//                     <div className='w-1/2'>
//                         <div className='flex gap-3 items-center mb-3'>
//                             {
//                                 tabs.map((item) => {
//                                     return <button
//                                         onClick={() => {
//                                             setSelTab(item)
//                                         }}
//                                         // className={` px-3 py-2 cursor-pointer text-sm rounded ${item == selTab ? 'bg-[#CE0058] text-white' : 'bg-neutral-200'}`}
//                                         className='btn btn-primary'

//                                     >
//                                         {item}</button>
//                                 })
//                             }
//                         </div>
//                         <div className='bg-white rounded'>
//                             <div>
//                                 {
//                                     selTab == 'Information' &&
//                                     <>
//                                         <table>
//                                             <tr>
//                                                 <TableCell>Caption</TableCell>
//                                                 <TableCell>{post.desc}</TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>User</TableCell>
//                                                 <TableCell>{post.user?.name} ({post.user?.username})</TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>Contest</TableCell>
//                                                 <TableCell>
//                                                     <div className='flex gap-3'>
//                                                         {post.contest?.title}
//                                                         <Edit size={18} className='text-blue-600 cursor-pointer' onClick={() => {
//                                                             setShowChangeContestModal(true)
//                                                         }}></Edit>
//                                                     </div>
//                                                 </TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>Published On</TableCell>
//                                                 <TableCell>{post.fcreatedAt}</TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>Likes</TableCell>
//                                                 <TableCell>{post.likes_count}</TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>Engagement</TableCell>
//                                                 <TableCell>{post.engagement}</TableCell>
//                                             </tr>


//                                             <tr>
//                                                 <TableCell>Dislikes</TableCell>
//                                                 <TableCell>{post.dislikes_count}</TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>
//                                                     <strong>Status</strong>
//                                                 </TableCell>
//                                                 <TableCell>{post.status}</TableCell>
//                                             </tr>

//                                             <tr>
//                                                 <TableCell>
//                                                     <strong>El Status</strong>
//                                                 </TableCell>
//                                                 <TableCell>{post.el_status}</TableCell>
//                                             </tr>
//                                         </table>


//                                         <div className='mt-3 flex items-center gap-3 mb-3 pb-3 px-3'>
//                                             <button
//                                                 className='btn btn-primary'
//                                                 disabled={changingStatus}
//                                                 onClick={() => {
//                                                     setChangingStatus(true)
//                                                     axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-trending', { trending: !post.trending }, {
//                                                         headers: {
//                                                             Authorization: 'Bearer ' + localStorage.getItem('token')
//                                                         }
//                                                     }
//                                                     ).then((res) => {
//                                                         const jsonRes = res.data
//                                                         console.log(jsonRes)
//                                                         if (jsonRes.success) {
//                                                             toast.success(jsonRes.message)
//                                                             getPost()
//                                                         }
//                                                     }
//                                                     ).catch((error) => {
//                                                         toast.error(error.message)
//                                                     }).finally(() => {
//                                                         setChangingStatus(false)
//                                                     })
//                                                 }}>
//                                                 {
//                                                     post.trending ? 'Remove from Trending' : 'Add to Trending'
//                                                 }
//                                             </button>

//                                             <button
//                                                 className='!hidden btn btn-primary'
//                                                 onClick={() => {
//                                                     router.post('/admin/posts/boost-status', { id: post.id, status: post.boost ? 0 : 1 }, {
//                                                         onSuccess: () => {
//                                                             router.reload()
//                                                             toast.success('Boost status updated')
//                                                         }
//                                                     })
//                                                 }}>
//                                                 {
//                                                     post.boost ? 'Remove from Boost' : 'Boost Post'
//                                                 }
//                                             </button>


//                                             {post.status != 'Published' &&
//                                                 <button
//                                                     className='btn btn-primary'
//                                                     onClick={() => {
//                                                         axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-status', { status: 'Published' }, {
//                                                             headers: {
//                                                                 Authorization: 'Bearer ' + localStorage.getItem('token')
//                                                             }
//                                                         }
//                                                         ).then((res) => {
//                                                             const jsonRes = res.data
//                                                             console.log(jsonRes)
//                                                             if (jsonRes.success) {
//                                                                 toast.success('Post published')
//                                                                 getPost()
//                                                             }
//                                                         })
//                                                     }}>
//                                                     Publish
//                                                 </button>
//                                             }

//                                             {post.status != 'Rejected' && post.status != 'Published' && <button
//                                                 className='btn btn-primary'
//                                                 onClick={() => {
//                                                     setShowRejectModal(true)
//                                                 }}>
//                                                 Reject
//                                             </button>}
//                                         </div>
//                                     </>
//                                 }

//                                 {
//                                     selTab == 'Post Blocked' &&
//                                     <div className='p-2'>
//                                         <Modal
//                                             show={showPostBlockedModal}
//                                             onClose={() =>
//                                                 setShowPostBlockedModal(false)

//                                             }
//                                         >

//                                             <h3 className='font-semibold'>Reason of post blocked</h3>
//                                             <div className='mt-2'>
//                                                 <div className='mb-3'>
//                                                     <InputLabel className='block'>Reason</InputLabel>
//                                                     <TextBox type='text' placeholder={'blocked_reason'} {...register('blocked_reason', { required: true })} className='w-full border border-gray-300 rounded p-2' />
//                                                     {/* {errors.blocked_reason && <div className='text-red-500'>blocked reason is required</div>} */}


//                                                 </div>

//                                                 <button
//                                                     className='btn btn-primary'
//                                                     disabled={changingContest}
//                                                     onClick={() => {
//                                                         alert("yogesh")
//                                                         setChangingContest(true)
//                                                         axios.put(import.meta.env.VITE_BASE_URL + '/admin/posts/' + post._id + '/blocked',
//                                                             {
//                                                                 blocked_reason,
//                                                                 isBlocked: isBlocked === 0 ? 1 : 0

//                                                             }, {
//                                                             headers: {
//                                                                 Authorization: 'Bearer ' + localStorage.getItem('token')
//                                                             }
//                                                         }
//                                                         ).then((res) => {
//                                                             const jsonRes = res.data
//                                                             console.log(jsonRes)
//                                                             if (jsonRes.success) {
//                                                                 toast.success('Post Blocked')
//                                                                 setShowChangeContestModal(false)
//                                                                 getPost()
//                                                             }
//                                                         }
//                                                         ).catch((error) => {
//                                                             toast.error(error.message)
//                                                         }).finally(() => {
//                                                             setChangingContest(false)
//                                                         })
//                                                     }}>{post.isBlocked ? 'Unblocked' : 'Blocked'}</button>
//                                             </div>
//                                         </Modal>

//                                     </div>
//                                 }
//                             </div>
//                         </div>



//                     </div>


//                 </div>
//             </div>


//             <Modal

//                 show={showChangeContestModal}
//                 onClose={() => {
//                     setShowChangeContestModal(false)
//                 }}
//             >
//                 <div className='p-4'>
//                     <h3 className='font-semibold'>Change Contest</h3>
//                     <div className='mt-2'>
//                         <div className='mb-3'>
//                             <InputLabel>Contest</InputLabel>
//                             <Select

//                                 onChange={(e) => {
//                                     setContestId(e.target.value)
//                                 }
//                                 }>
//                                 {
//                                     contests.map(contest => {
//                                         return <option value={contest._id} selected={contest._id == post.contest?._id}>{contest.title}</option>
//                                     }
//                                     )
//                                 }
//                             </Select>

//                         </div>

//                         <button
//                             className='btn btn-primary'
//                             disabled={changingContest}
//                             onClick={() => {
//                                 setChangingContest(true)
//                                 axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + post._id + '/change-contest', { contest_id: contestId }, {
//                                     headers: {
//                                         Authorization: 'Bearer ' + localStorage.getItem('token')
//                                     }
//                                 }
//                                 ).then((res) => {
//                                     const jsonRes = res.data
//                                     console.log(jsonRes)
//                                     if (jsonRes.success) {
//                                         toast.success('Contest changed')
//                                         setShowChangeContestModal(false)
//                                         getPost()
//                                     }
//                                 }
//                                 ).catch((error) => {
//                                     toast.error(error.message)
//                                 }).finally(() => {
//                                     setChangingContest(false)
//                                 })
//                             }}>Update</button>
//                     </div>
//                 </div>
//             </Modal>

//             {/*  */}



//             <Modal

//                 show={showRejectModal}
//                 onClose={() => {
//                     setShowRejectModal(false)
//                 }}
//             >
//                 <div className='p-4'>
//                     <h3 className='font-semibold'>Reject Post</h3>
//                     <div className='mt-2'>
//                         <div className='mb-3'>
//                             <InputLabel>Reason</InputLabel>
//                             <TextArea value={reason} onChange={(e) => {
//                                 setReason(e.target.value)
//                             }}></TextArea>
//                         </div>

//                         <button
//                             className='btn btn-primary'
//                             disabled={changingStatus}
//                             onClick={() => {
//                                 setChangingStatus(true)
//                                 axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-status', { status: 'Rejected', reason: reason }, {
//                                     headers: {
//                                         Authorization: 'Bearer ' + localStorage.getItem('token')
//                                     }
//                                 }
//                                 ).then((res) => {
//                                     const jsonRes = res.data
//                                     console.log(jsonRes)
//                                     if (jsonRes.success) {
//                                         toast.success('Post rejected')
//                                         setShowRejectModal(false)
//                                         getPost()
//                                     }
//                                 }
//                                 ).catch((error) => {
//                                     toast.error(error.message)
//                                 }).finally(() => {
//                                     setChangingStatus(false)
//                                 })

//                             }}>Submit</button>
//                     </div>
//                 </div>
//             </Modal>



//         </div>
//     )
// }



import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Modal from '../components/Modal'
import TableCell from '../components/TableCell'
import { Download, Edit } from 'lucide-react'
import { toast } from 'react-toastify'
import InputLabel from '../components/InputLabel'
import Select from '../components/Select'
import TextArea from '../components/TextArea'
import { Replay } from 'vimond-replay'
import 'vimond-replay/index.css';
import HlsjsVideoStreamer from 'vimond-replay/video-streamer/hlsjs';
import TextBox from '../components/TextBox'
import { useForm } from 'react-hook-form'

export default function PostDetails() {
    const { id } = useParams()
    const [post, setPost] = useState(null)
    const [contests, setContests] = useState([])
    const [showChangeContestModal, setShowChangeContestModal] = useState(false)
    const [showPostBlockedModal, setShowPostBlockedModal] = useState(false)
    const [contestId, setContestId] = useState(null)
    const [changingContest, setChangingContest] = useState(false)
    const [showRejectModal, setShowRejectModal] = useState(false)
    const [changingStatus, setChangingStatus] = useState(false)
    const [reason, setReason] = useState('')

    const tabs = ['Information',]
    const [selTab, setSelTab] = useState(tabs[0])

    const { register, handleSubmit, reset, formState: { errors }, } = useForm({
        defaultValues: {
            blocked_reason: '',
            isBlocked: false
        }
    })

    const getContests = () => {
        axios.get(import.meta.env.VITE_BASE_URL + '/admin/contests?pagination=false', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContests(res.data.data.docs)
        }).catch(error => {
            console.error('Error fetching contests:', error)
            toast.error('Failed to load contests')
        })
    }

    const getPost = async () => {
        try {
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            setPost(jsonRes.data)
        } catch (error) {
            console.log(error)
            toast.error('Failed to load post details')
        }
    }


    const handleBlockPost = (formData) => {
        console.log("Form Data:", formData)

        axios.put(
            `${import.meta.env.VITE_BASE_URL}/admin/posts/${post._id}/blocked`,
            {
                blocked_reason: formData.blocked_reason,
                isBlocked: post.isBlocked === false ? true : false
            },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            }
        ).then((res) => {
            const jsonRes = res.data
            if (jsonRes.success) {
                toast.success(`Post ${post.isBlocked ? 'Unblocked' : 'Blocked'} Successfully`)
                setShowPostBlockedModal(false)
                setSelTab('Information')
                reset()
                getPost()
            }
        }).catch((error) => {
            toast.error(error.response?.data?.message || error.message)
        })
    }

    // Handle tab click
    const handleTabClick = (tab) => {
        setSelTab(tab)
        if (tab === 'Post Blocked') {
            setShowPostBlockedModal(true)
        }
    }

    useEffect(() => {
        getPost()
        getContests()
    }, [])

    return (
        post && <div>
            <div>
                <div className='rounded flex items-start gap-5'>
                    <div className='bg-white w-1/2'>
                        <Replay
                            options={{
                                controls: {
                                    qualitySelectionStrategy: 'fix-bitrate',
                                    includeControls: [
                                        'qualitySelector',
                                        'playPauseButton',
                                        'timeline',
                                        'timeDisplay',
                                        'volume',
                                        'fullscreenButton',
                                    ]
                                },
                            }}
                            initialPlaybackProps={{ isPaused: true }}
                            source={post.video_url}
                        >
                            <HlsjsVideoStreamer />
                        </Replay>

                        <div className='mt-5 px-4 mb-5'>
                            <a href={post.ovideo_url}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='mt-3 flex items-center gap-3 hover:text-blue-600 duration-300'>
                                <Download size={17} />
                                Download Video
                            </a>
                        </div>
                    </div>

                    <div className='w-1/2'>
                        <div className='flex justify-between gap-3 items-center mb-3'>
                            {tabs.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => handleTabClick(item)}
                                    className={`btn ${selTab === item ? 'btn-primary' : 'btn-secondary'}`}
                                >
                                    {item}
                                </button>
                            ))}

                            <button className={` btn btn-primary    `}
                                onClick={() => setShowPostBlockedModal(true)}

                            >
                                {(post.isBlocked === false || post.isBlocked == null) ? 'Blocked Post' : 'Unblocked Post'}

                                <div className='p-2'>
                                    <Modal
                                        show={showPostBlockedModal}
                                        onClose={() => {
                                            setShowPostBlockedModal(false)
                                            setSelTab('Information')
                                            reset()
                                        }}
                                    >
                                        <h3 className='font-semibold text-center text-2xl m-4 '>
                                            {(post.isBlocked === false || post.isBlocked == null) ? 'Blocked Post' : 'Unblocked Post'}
                                        </h3>
                                        <form
                                            className=' p-3'
                                            onSubmit={handleSubmit(handleBlockPost)}>
                                            <div className='mt-2 p-2'>
                                                <div className='mb-4'>
                                                    <InputLabel className='block text-sm font-medium text-gray-700 mb-2'>
                                                        Reason
                                                    </InputLabel>
                                                    <TextArea

                                                        placeholder='Enter reason for blocking/unblocking'
                                                        {...register('blocked_reason', { required: true })}
                                                        className='w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                                    />
                                                    {errors.blocked_reason && (
                                                        <div className='text-red-500 text-sm mt-1'>
                                                            Blocked reason is required
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex justify-end space-x-3">
                                                    <button
                                                        type="button"
                                                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        onClick={() => {
                                                            setShowPostBlockedModal(false)
                                                            setSelTab('Information')
                                                            reset()
                                                        }}
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        type="submit"
                                                        className={` btn btn-primary`}
                                                    >
                                                        {(post.isBlocked === false || post.isBlocked == null) ? 'Blocked Post' : 'Unblock Post'}
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </Modal>
                                </div>
                            </button>
                        </div>

                        <div className='bg-white rounded'>
                            <div>
                                {selTab === 'Information' && (
                                    <>
                                        <table className='w-full'>
                                            <tbody>
                                                <tr>
                                                    <TableCell>Caption</TableCell>
                                                    <TableCell>{post.desc}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>User</TableCell>
                                                    <TableCell>{post.user?.name} ({post.user?.username})</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Contest</TableCell>
                                                    <TableCell>
                                                        <div className='flex gap-3'>
                                                            {post.contest?.title}
                                                            <Edit
                                                                size={18}
                                                                className='text-blue-600 cursor-pointer'
                                                                onClick={() => setShowChangeContestModal(true)}
                                                            />
                                                        </div>
                                                    </TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Published On</TableCell>
                                                    <TableCell>{post.fcreatedAt}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Likes</TableCell>
                                                    <TableCell>{post.likes_count}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Engagement</TableCell>
                                                    <TableCell>{post.engagement ? post.engagement : 'Null'}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Blocked Reason</TableCell>
                                                    <TableCell>{post.blocked_reason ? post.blocked_reason : 'Null'}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Dislikes</TableCell>
                                                    <TableCell>{post.dislikes_count}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>Post Report Count</TableCell>
                                                    <TableCell>
                                                        <p className={`${post.reportsCount >= 4 ? 'text-red-500' : 'text-gray-500'}`}>
                                                            {post.reportsCount}
                                                        </p>
                                                    </TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>
                                                        <strong>Status</strong>
                                                    </TableCell>
                                                    <TableCell>{post.status}</TableCell>
                                                </tr>
                                                <tr>
                                                    <TableCell>
                                                        <strong>El Status</strong>
                                                    </TableCell>
                                                    <TableCell>{post.el_status}</TableCell>
                                                </tr>
                                            </tbody>
                                        </table>

                                        <div className='mt-3 flex items-center gap-3 mb-3 pb-3 px-3'>
                                            <button
                                                className='btn btn-primary'
                                                disabled={changingStatus}
                                                onClick={() => {
                                                    setChangingStatus(true)
                                                    axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-trending',
                                                        { trending: !post.trending },
                                                        {
                                                            headers: {
                                                                Authorization: 'Bearer ' + localStorage.getItem('token')
                                                            }
                                                        }
                                                    ).then((res) => {
                                                        const jsonRes = res.data
                                                        if (jsonRes.success) {
                                                            toast.success(jsonRes.message)
                                                            getPost()
                                                        }
                                                    }).catch((error) => {
                                                        toast.error(error.message)
                                                    }).finally(() => {
                                                        setChangingStatus(false)
                                                    })
                                                }}
                                            >
                                                {post.trending ? 'Remove from Trending' : 'Add to Trending'}
                                            </button>

                                            {post.status !== 'Published' && (
                                                <button
                                                    className='btn btn-primary'
                                                    onClick={() => {
                                                        axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-status',
                                                            { status: 'Published' },
                                                            {
                                                                headers: {
                                                                    Authorization: 'Bearer ' + localStorage.getItem('token')
                                                                }
                                                            }
                                                        ).then((res) => {
                                                            const jsonRes = res.data
                                                            if (jsonRes.success) {
                                                                toast.success('Post published')
                                                                getPost()
                                                            }
                                                        }).catch(error => {
                                                            toast.error(error.message)
                                                        })
                                                    }}
                                                >
                                                    Publish
                                                </button>
                                            )}

                                            {post.status !== 'Rejected' && post.status !== 'Published' && (
                                                <button
                                                    className='btn btn-primary'
                                                    onClick={() => setShowRejectModal(true)}
                                                >
                                                    Reject
                                                </button>
                                            )}
                                        </div>
                                    </>
                                )}


                            </div>
                        </div>


                    </div>
                </div>
            </div>

            {/* Change Contest Modal */}
            <Modal
                show={showChangeContestModal}
                onClose={() => setShowChangeContestModal(false)}
            >
                <div className='p-4'>
                    <h3 className='font-semibold'>Change Contest</h3>
                    <div className='mt-2'>
                        <div className='mb-3'>
                            <InputLabel>Contest</InputLabel>
                            <Select
                                onChange={(e) => setContestId(e.target.value)}
                                defaultValue={post.contest?._id}
                            >
                                {contests.map(contest => (
                                    <option key={contest._id} value={contest._id}>
                                        {contest.title}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <button
                            className='btn btn-primary'
                            disabled={changingContest}
                            onClick={() => {
                                setChangingContest(true)
                                axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + post._id + '/change-contest',
                                    { contest_id: contestId },
                                    {
                                        headers: {
                                            Authorization: 'Bearer ' + localStorage.getItem('token')
                                        }
                                    }
                                ).then((res) => {
                                    const jsonRes = res.data
                                    if (jsonRes.success) {
                                        toast.success('Contest changed')
                                        setShowChangeContestModal(false)
                                        getPost()
                                    }
                                }).catch((error) => {
                                    toast.error(error.message)
                                }).finally(() => {
                                    setChangingContest(false)
                                })
                            }}
                        >
                            Update
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Reject Post Modal */}
            <Modal
                show={showRejectModal}
                onClose={() => setShowRejectModal(false)}
            >
                <div className='p-4'>
                    <h3 className='font-semibold'>Reject Post</h3>
                    <div className='mt-2'>
                        <div className='mb-3'>
                            <InputLabel>Reason</InputLabel>
                            <TextArea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="Enter reason for rejection"
                            />
                        </div>

                        <button
                            className='btn btn-primary'
                            disabled={changingStatus || !reason.trim()}
                            onClick={() => {
                                setChangingStatus(true)
                                axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-status',
                                    { status: 'Rejected', reason: reason },
                                    {
                                        headers: {
                                            Authorization: 'Bearer ' + localStorage.getItem('token')
                                        }
                                    }
                                ).then((res) => {
                                    const jsonRes = res.data
                                    if (jsonRes.success) {
                                        toast.success('Post rejected')
                                        setShowRejectModal(false)
                                        setReason('')
                                        getPost()
                                    }
                                }).catch((error) => {
                                    toast.error(error.message)
                                }).finally(() => {
                                    setChangingStatus(false)
                                })
                            }}
                        >
                            Submit
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    )
}