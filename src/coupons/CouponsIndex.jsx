import axios from 'axios'
import React, { useEffect, useState } from 'react'
import TableHead from '../components/TableHead'
import TableCell from '../components/TableCell'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { Edit, Eye, Percent, SquarePen } from 'lucide-react'
import Pagination from '../components/Pagination'
import { toast } from 'react-toastify'

export default function CouponsIndex() {
  const [coupons, setCoupons] = useState({})
  const [loading, setLoading] = useState(false)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const getCoupons = async (page) => {
    try {
      setLoading(true)
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/admin/coupons?page=${page}`, {
        headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
      })
      const jsonRes = res.data
      console.log('coupons', jsonRes)
      if (jsonRes.success) {
        setCoupons(jsonRes.data)
      } else {
        toast.error('Failed to fetch coupons')
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getCoupons(searchParams.get('page') || 1)
  }, [searchParams])

  return (
    <div className='p-6 space-y-6 bg-base-100 min-h-screen'>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
            <Percent className="text-primary" size={32} />
            Coupons Management
          </h1>

        </div>

        <div className='flex gap-4'>


          <div className="stats shadow">
            <div className="stat">
              <div className="stat-figure text-primary">
                <Percent size={24} />
              </div>
              <div className="stat-title font-bold">Total Posts</div>
              <div className="stat-value text-primary">{coupons?.totalDocs || 0}</div>
            </div>
          </div>
        </div>

      </div>


      <div className="bg-white shadow-sm sm:rounded-lg mt-3">
        <div className="w-full overflow-x-auto">
          <table className="table table-zebra">
            <thead className="bg-primary text-white">
              <tr>
                <TableHead className='text-white'>Code</TableHead>
                <TableHead className='text-white'>Discount</TableHead>
                <TableHead className='text-white'>Type</TableHead>
                <TableHead className='text-white'>Min Amount</TableHead>
                <TableHead className='text-white'>Max Discount</TableHead>
                <TableHead className='text-white'>Status</TableHead>
                <TableHead className='text-white'>Expiry</TableHead>
                <TableHead className='text-white'>Created At</TableHead>
                <TableHead className='text-white'>Action</TableHead>
              </tr>
            </thead>
            <tbody>
              {!loading && coupons.docs?.map((c) => (
                <tr key={c._id}>
                  <TableCell>{c.coupon_code}</TableCell>
                  <TableCell>{c.discount}{c.discount_type === 'percentage' ? '%' : ''}</TableCell>
                  <TableCell>{c.discount_type}</TableCell>
                  <TableCell>{c.min_amount}</TableCell>
                  <TableCell>{c.max_discount}</TableCell>
                  <TableCell>
                    <span className={`inline-block py-1 px-2 text-xs rounded-lg text-white ${c.status === 1 ? 'bg-green-600' : 'bg-gray-600'}`}>
                      {c.status === 1 ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell>{new Date(c.expiry_date).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(c.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <span
                      title="Edit"
                      className="btn btn-ghost btn-sm text-warning hover:bg-warning hover:text-warning-content"

                      onClick={() => navigate(`/coupons/${c._id}/edit`)}
                    >
                      <SquarePen size={15} />
                    </span>

                  </TableCell>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4">
          {!loading && <Pagination data={coupons} />}
        </div>
      </div>
    </div>
  )
}
