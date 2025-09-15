import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Modal from '../components/Modal'
import ReactPlayer from 'react-player'
import TableCell from '../components/TableCell'
import { Download, Edit } from 'lucide-react'
import PrimaryButton from '../components/PrimaryButton'
import { toast } from 'react-toastify'
import InputLabel from '../components/InputLabel'
import Select from '../components/Select'
import TextArea from '../components/TextArea'
import { Replay } from 'vimond-replay'
import 'vimond-replay/index.css';
import HlsjsVideoStreamer from 'vimond-replay/video-streamer/hlsjs';
export default function PostDetails() {

    const { id } = useParams()

    const [post, setPost] = useState(null)

    const [contests, setContests] = useState([])

    const [showChangeContestModal, setShowChangeContestModal] = useState(false)

    const [contestId, setContestId] = useState(null)

    const [changingContest, setChangingContest] = useState(false)

    const [showRejectModal, setShowRejectModal] = useState(false)

    const [changingStatus, setChangingStatus] = useState(false)

    const [reason, setReason] = useState('')


    const tabs = ['Information']
    // const tabs = ['Information', 'Review History']

    const [selTab, setSelTab] = useState(tabs[0])




    const getContests = () => {
        console.log('getting contests', localStorage.getItem('token'))
        axios.get(import.meta.env.VITE_BASE_URL + '/admin/contests?pagination=false', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token')
            }
        }).then(res => {
            setContests(res.data.data.docs)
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
                            source={post.video_url}>

                            <HlsjsVideoStreamer />

                        </Replay>


                        <div className='mt-5 px-4 mb-5'>
                            <a href={post.ovideo_url}
                                target='_blank'
                                className='mt-3 flex items-center gap-3 hover:text-blue-600 duration-300'>
                                <Download size={17} />
                                Download Video</a>
                        </div>
                    </div>

                    <div className='w-1/2'>
                        <div className='flex gap-3 items-center mb-3'>
                            {
                                tabs.map((item) => {
                                    return <button
                                        onClick={() => {
                                            setSelTab(item)
                                        }}
                                        // className={` px-3 py-2 cursor-pointer text-sm rounded ${item == selTab ? 'bg-[#CE0058] text-white' : 'bg-neutral-200'}`}
                                        className='btn btn-primary'

                                    >
                                        {item}</button>
                                })
                            }
                        </div>
                        <div className='bg-white rounded'>




                            <div>
                                {
                                    selTab == 'Information' &&
                                    <>
                                        <table>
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
                                                        <Edit size={18} className='text-blue-600 cursor-pointer' onClick={() => {
                                                            setShowChangeContestModal(true)
                                                        }}></Edit>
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
                                                <TableCell>{post.engagement}</TableCell>
                                            </tr>


                                            <tr>
                                                <TableCell>Dislikes</TableCell>
                                                <TableCell>{post.dislikes_count}</TableCell>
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
                                        </table>


                                        <div className='mt-3 flex items-center gap-3 mb-3 pb-3 px-3'>
                                            <button
                                                className='btn btn-primary'
                                                disabled={changingStatus}
                                                onClick={() => {
                                                    setChangingStatus(true)
                                                    axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-trending', { trending: !post.trending }, {
                                                        headers: {
                                                            Authorization: 'Bearer ' + localStorage.getItem('token')
                                                        }
                                                    }
                                                    ).then((res) => {
                                                        const jsonRes = res.data
                                                        console.log(jsonRes)
                                                        if (jsonRes.success) {
                                                            toast.success(jsonRes.message)
                                                            getPost()
                                                        }
                                                    }
                                                    ).catch((error) => {
                                                        toast.error(error.message)
                                                    }).finally(() => {
                                                        setChangingStatus(false)
                                                    })
                                                }}>
                                                {
                                                    post.trending ? 'Remove from Trending' : 'Add to Trending'
                                                }
                                            </button>

                                            <button
                                                className='!hidden btn btn-primary'
                                                onClick={() => {
                                                    router.post('/admin/posts/boost-status', { id: post.id, status: post.boost ? 0 : 1 }, {
                                                        onSuccess: () => {
                                                            router.reload()
                                                            toast.success('Boost status updated')
                                                        }
                                                    })
                                                }}>
                                                {
                                                    post.boost ? 'Remove from Boost' : 'Boost Post'
                                                }
                                            </button>


                                            {post.status != 'Published' &&
                                                <button
                                                    className='btn btn-primary'
                                                    onClick={() => {
                                                        axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-status', { status: 'Published' }, {
                                                            headers: {
                                                                Authorization: 'Bearer ' + localStorage.getItem('token')
                                                            }
                                                        }
                                                        ).then((res) => {
                                                            const jsonRes = res.data
                                                            console.log(jsonRes)
                                                            if (jsonRes.success) {
                                                                toast.success('Post published')
                                                                getPost()
                                                            }
                                                        })
                                                    }}>
                                                    Publish
                                                </button>
                                            }

                                            {post.status != 'Rejected' && post.status != 'Published' && <button
                                                className='btn btn-primary'
                                                onClick={() => {
                                                    setShowRejectModal(true)
                                                }}>
                                                Reject
                                            </button>}
                                        </div>
                                    </>
                                }

                                {
                                    selTab == 'Review History' &&
                                    <></>
                                }
                            </div>
                        </div>



                    </div>


                </div>
            </div>


            <Modal

                show={showChangeContestModal}
                onClose={() => {
                    setShowChangeContestModal(false)
                }}
            >
                <div className='p-4'>
                    <h3 className='font-semibold'>Change Contest</h3>
                    <div className='mt-2'>
                        <div className='mb-3'>
                            <InputLabel>Contest</InputLabel>
                            <Select

                                onChange={(e) => {
                                    setContestId(e.target.value)
                                }
                                }>
                                {
                                    contests.map(contest => {
                                        return <option value={contest._id} selected={contest._id == post.contest?._id}>{contest.title}</option>
                                    }
                                    )
                                }
                            </Select>

                        </div>

                        <button
                            className='btn btn-primary'
                            disabled={changingContest}
                            onClick={() => {
                                setChangingContest(true)
                                axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + post._id + '/change-contest', { contest_id: contestId }, {
                                    headers: {
                                        Authorization: 'Bearer ' + localStorage.getItem('token')
                                    }
                                }
                                ).then((res) => {
                                    const jsonRes = res.data
                                    console.log(jsonRes)
                                    if (jsonRes.success) {
                                        toast.success('Contest changed')
                                        setShowChangeContestModal(false)
                                        getPost()
                                    }
                                }
                                ).catch((error) => {
                                    toast.error(error.message)
                                }).finally(() => {
                                    setChangingContest(false)
                                })
                            }}>Update</button>
                    </div>
                </div>
            </Modal>

            {/*  */}



            <Modal

                show={showRejectModal}
                onClose={() => {
                    setShowRejectModal(false)
                }}
            >
                <div className='p-4'>
                    <h3 className='font-semibold'>Reject Post</h3>
                    <div className='mt-2'>
                        <div className='mb-3'>
                            <InputLabel>Reason</InputLabel>
                            <TextArea value={reason} onChange={(e) => {
                                setReason(e.target.value)
                            }}></TextArea>
                        </div>

                        <button
                            className='btn btn-primary'
                            disabled={changingStatus}
                            onClick={() => {
                                setChangingStatus(true)
                                axios.post(import.meta.env.VITE_BASE_URL + '/admin/posts/' + id + '/change-status', { status: 'Rejected', reason: reason }, {
                                    headers: {
                                        Authorization: 'Bearer ' + localStorage.getItem('token')
                                    }
                                }
                                ).then((res) => {
                                    const jsonRes = res.data
                                    console.log(jsonRes)
                                    if (jsonRes.success) {
                                        toast.success('Post rejected')
                                        setShowRejectModal(false)
                                        getPost()
                                    }
                                }
                                ).catch((error) => {
                                    toast.error(error.message)
                                }).finally(() => {
                                    setChangingStatus(false)
                                })

                            }}>Submit</button>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
