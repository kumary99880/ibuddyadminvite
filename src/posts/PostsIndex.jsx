import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { Link, useSearchParams } from 'react-router'
import { Eye } from 'lucide-react'
import Pagination from '../components/Pagination'

export default function PostsIndex() {

    const [posts, setPosts] = useState([])

    const [loading, setLoading] = useState(false)

    const [searchParams, setSearchParams] = useSearchParams()

    const getPosts = async (page) => {
        try {
            setLoading(true)
            const res = await axios.get('https://backend.imergebuddy.com/admin/posts?page='+page, {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = res.data
            console.log(jsonRes.data)
            setPosts(jsonRes.data)
        } catch (error) {
            alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPosts(searchParams.get('page') || 1)
    }, [searchParams])
    return (
        <div className="">


            <div className="bg-white  shadow-sm sm:rounded-lg mt-3">
                <div className='w-full overflow-y-auto'>
                    <table className='w-full '>
                        <thead>
                            <tr>
                                <TableHead>Post</TableHead>
                                <TableHead>User</TableHead>
                                <TableHead>Contest</TableHead>

                                <TableHead>Likes</TableHead>
                                <TableHead>Dislikes</TableHead>


                                <TableHead>Engage</TableHead>

                                <TableHead>Status</TableHead>
                                <TableHead>EL Status</TableHead>

                                <TableHead>Trending</TableHead>

                                <TableHead>Published At</TableHead>


                                <TableHead>Action</TableHead>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                loading ? null : posts.docs?.map((item, index) => {
                                    return <tr>
                                        <TableCell>
                                            <div className='flex items-start gap-3'>
                                                <div className='w-16 h-16 flex items-center justify-center border border-neutral-200 rounded'>
                                                    <img className=' rounded h-16 object-contain' src={item.image} alt="" />
                                                </div>
                                                <div className='flex-1'>
                                                    {item.desc}
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {item.user?.name}
                                        </TableCell>

                                        <TableCell>
                                            {item.contest?.title}
                                        </TableCell>
                                        <TableCell>
                                            {item.likes_count}
                                        </TableCell>

                                        <TableCell>
                                            {item.dislikes_count}
                                        </TableCell>



                                        <TableCell>
                                            <Link to={'/admin/posts/likes/' + item._id}>
                                                {item.engagement}</Link>
                                        </TableCell>

                                        <TableCell>
                                            {item.status}
                                        </TableCell>


                                        <TableCell>
                                            {item.el_status}
                                        </TableCell>


                                        <TableCell>

                                            <span className={`inline-block  py-1 px-2 text-xs rounded-full text-white ${item.trending == 1 ? 'bg-[#CE0058]' : 'bg-slate-700'}`}>
                                                {item.trending == 1 ? 'Trending' : 'Not.Trending'}
                                            </span>
                                        </TableCell>


                                        <TableCell>
                                            {item.createdAt}
                                        </TableCell>

                                        <TableCell>
                                            <Link to={'/posts/' + item._id}>
                                                <Eye size={17}></Eye></Link>
                                        </TableCell>
                                    </tr>
                                })
                            }
                        </tbody>
                    </table>

                 
                </div>
                { !loading && <div className='px-4'>
                    <Pagination data={posts} />
                    </div>}
            </div>
        </div>

    )
}
