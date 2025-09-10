import axios from "axios";
import React, { useEffect, useState } from "react";
import TableHead from "../components/TableHead";
import { Delete, Eye, SquarePen, Ticket } from "lucide-react";
import TableCell from "../components/TableCell";
import { useNavigate, Link } from "react-router";
import Modal from "../components/Modal";
import CreateEventTicket from "../events/components/CreateEventTricket";


function EventTicketIndex() {
    const [eventTicket, setEventTicket] = useState([]);
    const [eventEditingTicket, setEventEditingTicket] = useState(null);
    const [eventBookingTicket, setEventBookingTicket] = useState(false);
    const navigate = useNavigate();

    const fetchTickets = async () => {
        try {
            const res = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/event-tickets`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            );


            setEventTicket(res.data.data.docs.tickets);
        } catch (err) {
            console.error("Error fetching tickets", err);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);


    const handleEventTicketDelete = async (ticketId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
        if (!confirmDelete) return;

        try {
            await axios.delete(`${import.meta.env.VITE_BASE_URL}/admin/event-tickets/${ticketId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            toast.success("Event Ticket deleted successfully!");

            fetchTickets();
        } catch (error) {
            console.error("Error deleting ticket:", error);
            toast.error("Failed to delete ticket. Please try again.");
        }
    };

    const handleEventTicketEdit = (id) => {
        const ticketToEdit = eventTicket.find((t) => t._id === id);

        if (ticketToEdit) {
            setEventEditingTicket(ticketToEdit);
            setEventBookingTicket(true); // 
        }
    };


    return (
        <div className="bg-white rounded">

            <div className="overflow-x-auto rounded-xl shadow h-[530px]">
                <table className="table table-zebra ">
                    <thead className="bg-primary text-primary-content ">
                        <tr>
                            <TableHead className="font-semibold text-white">#</TableHead>
                            <TableHead className="font-semibold text-white">Title</TableHead>
                            <TableHead className="font-semibold text-white">User</TableHead>
                            <TableHead className="font-semibold text-white">Buyer</TableHead>
                            <TableHead className="font-semibold text-white">Email</TableHead>
                            <TableHead className="font-semibold text-white">Phone</TableHead>
                            <TableHead className="font-semibold text-white">Total Price</TableHead>
                            <TableHead className="font-semibold text-white">Status</TableHead>
                            <TableHead className="font-semibold text-white">Created At</TableHead>

                            <TableHead className="font-semibold text-white">Action</TableHead>
                        </tr>
                    </thead>

                    <tbody>
                        {eventTicket?.map((item, index) => {
                            return (
                                <tr key={item._id}>
                                    <TableCell>{index + 1}</TableCell>

                                    <TableCell>
                                        <div className="flex gap-3">

                                            <div>
                                                <h4 className="font-semibold text-sm max-w-[160px] truncate">
                                                    {item.event_id?.title || "N/A"}
                                                </h4>
                                                <div className="text-sm">{item.event_ticket_variant?.title}</div>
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
                                                <div className="bg-amber-600 flex justify-center items-center text-center px-2 uppercase py-1 min-w-16 rounded-2xl text-white text-xs">
                                                    {item.status}
                                                </div>
                                            ) : item.status === "confirmed" ? (
                                                <div className="bg-sky-700 flex justify-center items-center text-center px-2 uppercase py-1 min-w-16 rounded-2xl text-white text-xs">
                                                    {item.status}
                                                </div>
                                            ) : (
                                                <div className="bg-red-700 flex justify-center items-center text-center px-2 uppercase py-1 min-w-16 rounded-2xl text-white text-xs">
                                                    {item.status}
                                                </div>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>{new Date(item.createdAt).toLocaleString()}</TableCell>

                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Link
                                                to={`/tickets/${item._id}`}
                                                className="btn btn-ghost btn-sm text-info hover:bg-info hover:text-info-content"
                                            >
                                                <Eye size={15} />
                                            </Link>
                                        </div>
                                    </TableCell>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Event Ticket Creation/Edit Modal */}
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
                        tickets={eventTicket} // ✅ fixed: using state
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
    );
}

export default EventTicketIndex;
