import { ArrowLeft, ArrowRight } from 'lucide-react'
import React from 'react'
import { useNavigate, useSearchParams } from 'react-router'

export default function Pagination({ data }) {

    const [searchParams, setSearchParams] = useSearchParams()

    const navigate = useNavigate()
    const totalPages = data.totalPages
    return (
        <div className='flex items-center md:flex-row flex-col'>
            <div className='flex items-center flex-1 flex-wrap py-5 text-sm gap-5'>
                <div className='cursor-pointer flex items-center gap-2 hover:text-[#CE0058]' onClick={() => {
                    if (data.prevPage) {
                        searchParams.set('page', data.prevPage)
                        navigate('?' + searchParams.toString())
                    }
                }}>
                    <ArrowLeft size={15}></ArrowLeft> Prev
                </div>

                {/* create loop of numbers using total Pages */}

                {
                    Array.from(Array(totalPages).keys()).map((page) => {
                        return page < 10 ? <div className={`cursor-pointer hover:text-[#CE0058] ${data.page == (page + 1) ? 'text-[#CE0058]' : ''}`} onClick={() => {
                            searchParams.set('page', page + 1)
                            navigate('?' + searchParams.toString())

                        }}>
                            {page + 1}
                        </div> : null
                    })
                }

                {
                    totalPages > 10 ? <div className='cursor-pointer'>...</div> : null
                }

                {
                    totalPages > 10 ? <div className={`cursor-pointer hover:text-[#CE0058] ${data.page == totalPages ? 'text-[#CE0058]' : ''}`} onClick={() => {
                        searchParams.set('page', totalPages)
                        navigate('?' + searchParams.toString())

                    }}>
                        {totalPages}
                    </div> : null
                }

                <div className='cursor-pointer flex items-center gap-2 hover:text-[#CE0058]' onClick={() => {
                    if (data.nextPage) {
                        searchParams.set('page', data.nextPage)
                        navigate('?' + searchParams.toString())

                    }
                }}>
                    Next

                    <ArrowRight size={15}></ArrowRight>
                </div>
            </div>

            <div className='text-sm'>
                Total Item: {data.totalDocs}
            </div>
        </div>
    )
}
