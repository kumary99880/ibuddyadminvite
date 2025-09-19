import axios from "axios";
import React, { useEffect, useState } from "react";
import TableHead from "../components/TableHead";
import {
    Filter,
    Phone,
    Search,
    Ticket,
    User,
    Eye,
    Download,
} from "lucide-react";
import TableCell from "../components/TableCell";
import { useNavigate, Link, useSearchParams } from "react-router";
import Modal from "../components/Modal";
import CreateEventTicket from "../events/components/CreateEventTricket";
import { useForm } from "react-hook-form";
import Pagination from "../components/Pagination";

const statuses = ["all", "pending", "confirmed", "cancelled"];

function EventTicketIndex() {
    const [eventTicket, setEventTicket] = useState([]);
    const [eventEditingTicket, setEventEditingTicket] = useState(null);
    const [eventBookingTicket, setEventBookingTicket] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: searchParams.get("name") || "",
            phone: searchParams.get("phone") || "",
            status: searchParams.get("status") || "all",
        },
    });

    // ✅ API call
    const fetchTickets = async () => {
        try {
            const query = new URLSearchParams({
                page: searchParams.get("page") || 1,
                name: searchParams.get("name") || "",
                phone: searchParams.get("phone") || "",
                status:
                    searchParams.get("status") === "all"
                        ? ""
                        : searchParams.get("status") || "",
            }).toString();

            const res = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/event-tickets?${query}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            );


            setEventTicket(res.data.data.tickets);
        } catch (err) {
            console.error("Error fetching tickets", err);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [searchParams]);


    //   console.log("jhjkl;",eventTicket)


    const onSubmit = (data) => {
        setSearchParams({
            page: 1,
            name: data.name || "",
            phone: data.phone || "",
            status: data.status || "all",
        });
    };





    const handleDownload = async () => {
        const downloadTickets = window.confirm("Are you sure you want to download Tickets?");
        if (!downloadTickets) return;

        try {
            // ✅ Get filters from searchParams
            const name = searchParams.get("name") || "";
            const phone = searchParams.get("phone") || "";
            const status = searchParams.get("status") || "";

            // ✅ build query (skip page to download ALL filtered tickets)
            const queryParams = new URLSearchParams({
                name,
                phone,
                status,
            });

            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/tickets-download?${queryParams.toString()}`,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                    responseType: "blob",
                }
            );

            // ✅ Create download link
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "event_tickets.xlsx");
            document.body.appendChild(link);
            link.click();

            // ✅ Cleanup
            link.remove();
            window.URL.revokeObjectURL(url);

            toast.success("Tickets downloaded successfully ✅");
        } catch (error) {
            console.error("Error downloading tickets:", error);
            const data = error.response?.data;
            toast.error(data?.message || "Something went wrong");
        }
    };

    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                    <Ticket className="text-primary" size={32} />
                    Events Tickets
                </h1>


                <div className='flex gap-4'>
                    <div className="stats shadow">
                        <div className="stat">
                            <div className="stat-figure text-primary">
                                <Ticket size={24} />
                            </div>
                            <div className="stat-title font-bold">Total Tickets</div>
                            <div className="stat-value text-primary">{eventTicket?.totalDocs || 0}</div>
                        </div>


                    </div>

                    <button
                        onClick={handleDownload}
                        className="btn  btn-primary"
                    >
                        <Download size={16} /> Download
                    </button>
                </div>


            </div>

            {/* Filters Card */}
            <div className="card bg-base-200 shadow-lg mt-6">
                <div className="card-body">
                    <div className="flex items-center gap-3 mb-4">
                        <Filter className="text-primary" size={20} />
                        <h2 className="card-title">Filter Data</h2>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Name */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <User size={16} /> Name
                                    </span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search name..."
                                    className="input input-bordered w-full"
                                    {...register("name")}
                                />
                            </div>

                            {/* Phone */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Phone size={16} /> Phone
                                    </span>
                                </label>
                                <input
                                    type="number"
                                    placeholder="Search phone..."
                                    className="input input-bordered w-full"
                                    {...register("phone")}
                                />
                            </div>

                            {/* Status */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Status</span>
                                </label>
                                <select
                                    className="select select-bordered w-full"
                                    {...register("status")}
                                >
                                    {statuses.map((status, index) => (
                                        <option key={index} value={status}>
                                            {status.charAt(0).toUpperCase() + status.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button type="submit" className="btn btn-primary">
                                <Search size={16} /> Apply Filters
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded mt-6">
                <div className="overflow-x-auto  shadow ">
                    <table className="table table-zebra">
                        <thead className="bg-primary text-white">
                            <tr>
                                <TableHead className='text-white'>#</TableHead>
                                <TableHead className='text-white'>Title</TableHead>
                                <TableHead className='text-white'>User</TableHead>
                                <TableHead className='text-white'>Buyer</TableHead>
                                <TableHead className='text-white'>Email</TableHead>
                                <TableHead className='text-white'>Phone</TableHead>
                                <TableHead className='text-white'>Total Price</TableHead>
                                <TableHead className='text-white'>Status</TableHead>
                                <TableHead className='text-white'>Created At</TableHead>
                                <TableHead className='text-white'>Action</TableHead>
                            </tr>
                        </thead>

                        <tbody>
                            {eventTicket?.docs?.length > 0 ? (
                                eventTicket.docs.map((item, index) => (
                                    <tr key={item._id}>
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell>
                                            <div>
                                                <h4 className="font-semibold text-sm max-w-[160px] truncate">
                                                    {item.event_id?.title || "N/A"}
                                                </h4>
                                                <div className="text-sm">
                                                    {item.event_ticket_variant?.title}
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{item.user_id?.name}</TableCell>
                                        <TableCell>{item.name}</TableCell>
                                        <TableCell>{item.email}</TableCell>
                                        <TableCell>{item.phone}</TableCell>
                                        <TableCell>{item.total_price}</TableCell>
                                        <TableCell>
                                            <div className="flex justify-start">
                                                {item.status === "pending" ? (
                                                    <div className="bg-warning text-white text-xs px-2 py-1 rounded-lg uppercase">
                                                        {item.status}
                                                    </div>
                                                ) : item.status === "confirmed" ? (
                                                    <div className="bg-sky-700 text-white text-xs px-2 py-1 rounded-lg uppercase">
                                                        {item.status}
                                                    </div>
                                                ) : (
                                                    <div className="bg-red-700 text-white text-xs px-2 py-1 rounded-lg uppercase">
                                                        {item.status}
                                                    </div>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {new Date(item.createdAt).toLocaleString()}
                                        </TableCell>
                                        <TableCell>
                                            <Link
                                                to={`/tickets/${item._id}`}
                                                className="btn btn-ghost btn-sm text-info cursor-pointer hover:bg-info hover:text-info-content"
                                            >
                                                <Eye size={15} />
                                            </Link>
                                        </TableCell>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="11" className="text-center py-4 text-gray-500">
                                        No tickets found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>


                <div className="px-4">
                    <Pagination data={eventTicket} />
                </div>

                {/* Modal */}
                <Modal
                    show={eventBookingTicket}
                    onClose={() => setEventBookingTicket(false)}
                >
                    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
                        <div className="text-center mb-10">
                            <div className="bg-gradient-to-r from-[#CE0058] to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <Ticket className="text-white" size={36} />
                            </div>
                            <h2 className="text-4xl font-bold text-gray-800 mb-3">
                                {eventEditingTicket ? "Edit Event Ticket" : "Create Event Ticket"}
                            </h2>
                            <p className="text-gray-600 text-lg">
                                Configure your event ticket details and pricing
                            </p>
                        </div>

                        <CreateEventTicket
                            tickets={eventTicket}
                            eventEditingTicket={eventEditingTicket}
                            onCreate={() => {
                                setEventBookingTicket(false);
                                setEventEditingTicket(null);
                                fetchTickets();
                            }}
                        />
                    </div>
                </Modal>
            </div>
        </div>
    );
}

export default EventTicketIndex;
