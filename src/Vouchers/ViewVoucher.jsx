import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import { Edit } from "lucide-react";
import TableCell from "../components/TableCell";
import Modal from "../components/Modal";
import InputLabel from "../components/InputLabel";
import Select from "../components/Select";

export function ViewVoucher() {
  const { id } = useParams();
  const [voucher, setVoucher] = useState(null);
  const [status, setStatus] = useState("");
  const [showChangeVoucherModal, setShowChangeVoucherModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const statuses = ["Approved", "Rejected", "Under Review"];
  const navigate = useNavigate();

  const getViewVoucher = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/vouchers/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      const jsonRes = response.data;
      console.log("Voucher Response:", jsonRes);

      if (jsonRes.success) {
        setVoucher(jsonRes.data);
        setStatus(jsonRes.data.status || "");
      } else {
        toast.error("Failed to fetch voucher details.");
      }
    } catch (error) {
      console.error("Error fetching voucher:", error);
      const data = error.response?.data;
      toast.error(data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    getViewVoucher();
  }, []);

  const handleStatusChange = async () => {
    if (!voucher) return;

    setLoading(true);
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BASE_URL}/admin/vouchers-status/${voucher._id}`,
        { status: status },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      if (response.data.success) {
        const updatedStatus =
          response.data.data?.status || response.data.status || status;

        setVoucher((prev) => ({
          ...prev,
          status: updatedStatus,
        }));

        toast.success(response.data.message);
        setStatus(updatedStatus);
        setShowChangeVoucherModal(false);
      } else {
        toast.error(response.data.message || "Failed to update status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
      toast.error("Error updating status");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <>
      {voucher && (
        <div className="bg-white rounded">
          <table className="w-full">
            <tbody>
              <tr>
                <TableCell className="font-semibold">Image</TableCell>
                <TableCell>
                  <img
                    className="w-40 h-28 rounded"
                    src={voucher.image}
                    alt="voucher"
                  />
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Title</TableCell>
                <TableCell>{voucher.title}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Code</TableCell>
                <TableCell>{voucher.code}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Discount</TableCell>
                <TableCell>{voucher.discount}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Description</TableCell>
                <TableCell>
                  <div
                    dangerouslySetInnerHTML={{ __html: voucher.description }}
                  ></div>
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Price</TableCell>
                <TableCell>{voucher.price}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Expiry Date</TableCell>
                <TableCell>{formatDate(voucher.expiryDate)}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Status</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm font-medium ${
                        voucher.status === "Approved"
                          ? "bg-green-500"
                          : voucher.status === "Under Review"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {voucher.status}
                    </span>
                    <Edit
                      size={18}
                      className="text-blue-600 cursor-pointer"
                      onClick={() => setShowChangeVoucherModal(true)}
                    />
                  </div>
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Enable</TableCell>
                <TableCell>{voucher.enable ? "Yes" : "No"}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Created At</TableCell>
                <TableCell>{formatDate(voucher.createdAt)}</TableCell>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      <Modal
        show={showChangeVoucherModal}
        onClose={() => setShowChangeVoucherModal(false)}
      >
        <div className="p-4">
          <h3 className="font-semibold mb-4">Update Voucher Status</h3>

          <div className="mb-4">
            <InputLabel>Status</InputLabel>
            <Select value={status} onChange={(e) => setStatus(e.target.value)}>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>

          <button
            className="bg-primary text-white px-4 py-2 rounded  disabled:opacity-50"
            disabled={loading}
            onClick={handleStatusChange}
          >
            {loading ? "Updating..." : "Update Status"}
          </button>
        </div>
      </Modal>
    </>
  );
}
