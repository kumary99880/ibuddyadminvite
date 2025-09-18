import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  Eye,
  Edit,
  Plus,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TicketCheck,
} from "lucide-react";
import Pagination from "../components/Pagination";

export default function VoucherIndex() {
  const [vouchers, setVouchers] = useState({});
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const getVouchers = async (page) => {
    try {
      setLoading(true);
      const response = await axios.get(
        import.meta.env.VITE_BASE_URL + "/admin/vouchers?page=" + page,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      setVouchers(response.data.data);
    } catch (error) {
      console.error("Error fetching vouchers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getVouchers(searchParams.get("page") || 1);
  }, [searchParams]);

  return (
    <div className="p-6 space-y-6 bg-base-100 min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 items-center justify-between">
        <div className="flex gap-4">
          <div className="stat-figure text-primary">
            <TicketCheck size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
              Vouchers Management
            </h1>
            <p className="text-base-content/70 mt-1">
              Manage and monitor all vouchers
            </p>
          </div>
        </div>

        <div className='flex gap-4'>
          <div className="stats shadow">
            <div className="stat">
              <div className="stat-figure text-primary">
                <TicketCheck size={24} />
              </div>
              <div className="stat-title font-bold">Total Vouchers</div>
              <div className="stat-value text-primary">{vouchers?.totalDocs || 0}</div>
            </div>


          </div>

          <Link to="/vouchers/create" className="btn btn-primary">
            <Plus size={16} />
            Create Voucher
          </Link>
        </div>

      </div>

      {/* Vouchers Table */}
      <div className="card bg-base-200 shadow-lg">
        <div className="card-body p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="table table-zebra">
                  <thead className="bg-primary text-primary-content">
                    <tr>
                      <th className="font-semibold">Voucher</th>
                      <th className="font-semibold">Discount</th>
                      <th className="font-semibold">Price</th>
                      <th className="font-semibold">Expiry</th>
                      <th className="font-semibold">Status</th>
                      <th className="font-semibold">Enable</th>
                      <th className="font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vouchers?.docs?.map((item) => (
                      <tr key={item._id} className="hover">
                        {/* Voucher Info */}
                        <td>
                          <div className="flex items-center gap-4">
                            <div className="avatar">
                              <div className="mask mask-squircle w-16 h-16">
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className="object-cover"
                                />
                              </div>
                            </div>
                            <div>
                              <div className="font-bold text-md">
                                {item.title}
                              </div>
                              <div className="text-sm text-base-content/70">
                                {item.business?.name}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Discount */}
                        <td>
                          {item.discount}
                          {item.discountType === "percentage" ? "%" : "₹"} (
                          max {item.max_discount})
                        </td>

                        {/* Price */}
                        <td>₹{item.price}</td>

                        {/* Expiry */}
                        <td>
                          {new Date(item.expiryDate).toLocaleDateString()}
                        </td>

                        {/* Status */}
                        <td>
                          <div
                            className={`badge ${item.status === "Approved"
                              ? "badge-success"
                              : item.status === "Rejected"
                                ? "badge-error"
                                : "badge-warning"
                              }`}
                          >
                            {item.status}
                          </div>
                        </td>

                        {/* Enable */}
                        <td>
                          {item.enable === 1 ? (
                            <span className="badge badge-success">
                              <CheckCircle size={12} className="mr-1" /> Enabled
                            </span>
                          ) : (
                            <span className="badge badge-error">
                              <XCircle size={12} className="mr-1" /> Disabled
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td>
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/vouchers/${item._id}`}
                              className="btn btn-ghost btn-sm text-info hover:bg-info hover:text-info-content"
                            >
                              <Eye size={14} />
                            </Link>
                            <Link
                              to={`/vouchers/${item._id}/edit`}
                              className="btn btn-ghost btn-sm text-warning rounded hover:bg-warning hover:text-warning-content"
                            >
                              <Edit size={14} />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Empty State */}
              {vouchers?.docs?.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <h3 className="text-lg font-semibold text-base-content/70">
                    No vouchers found
                  </h3>
                  <p className="text-base-content/50 mb-4">
                    Get started by creating your first voucher
                  </p>
                  <Link to="/vouchers/create" className="btn btn-primary">
                    <Plus size={16} />
                    Create Voucher
                  </Link>
                </div>
              )}

              {/* Pagination */}
              {vouchers?.docs?.length > 0 && (
                <div className="border-t border-base-300 p-4">
                  <Pagination data={vouchers} />
                </div>
              )}
            </>
          )}
        </div>
      </div>


    </div>
  );
}
