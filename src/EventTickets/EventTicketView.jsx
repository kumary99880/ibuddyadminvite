import React, { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Phone, User, Mail, Tag, Download } from "lucide-react";
import { useParams } from "react-router";
import axios from "axios";
import { toast } from "react-toastify";

export default function EventTicketView() {
    const [ticket, setTicket] = useState(null);

    const { id } = useParams();

    const getViewTickets = async () => {
        try {
            const response = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/event-tickets/${id}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            );

            const jsonRes = response.data;
            if (jsonRes.success) {
                setTicket(jsonRes.data); // ✅ store booking object
            } else {
                toast.error("Failed to fetch ticket details.");
            }
        } catch (error) {
            console.error("Error fetching ticket:", error);
            const data = error.response?.data;
            toast.error(data?.message || "Something went wrong");
        }
    };


    const handleDownload = async () => {
  const downloadTickets = window.confirm("Are you sure you want to download Tickets?");
  if (!downloadTickets) return;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_BASE_URL}/admin/tickets-download`,
      {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        responseType: "blob", // ✅ important for Excel file
      }
    );

    // Create a blob link for download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "event_tickets.xlsx"); // ✅ filename
    document.body.appendChild(link);
    link.click();

    // Cleanup
    link.remove();
    window.URL.revokeObjectURL(url);

    toast.success("Tickets downloaded successfully ✅");
  } catch (error) {
    console.error("Error downloading tickets:", error);
    const data = error.response?.data;
    toast.error(data?.message || "Something went wrong");
  }
};


    useEffect(() => {
        getViewTickets();
    }, []);

    if (!ticket) {
        return <p className="text-center py-10 text-gray-500">Loading...</p>;
    }

    const event = ticket.event_id;
    const buyer = ticket.user_id;
    const variant = ticket.event_ticket_variant;

    return (


        <div className="max-w-5xl mx-auto my-8 bg-white shadow-lg rounded-2xl overflow-hidden ">
            {/* Header */}
            <div className="p-6 border-b flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">{event.title}</h1>
                <div className="flex gap-4">
                    <span
                        className={`px-4 py-1 text-sm font-semibold rounded-full
        ${ticket.status === "confirmed" ? "bg-green-100 text-green-700" :
                                ticket.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                                    "bg-red-100 text-red-700"}`}
                    >
                        {ticket.status}
                    </span>

                    <button
                        onClick={handleDownload}
                        className="btn btn-outline btn-sm flex items-center gap-2"
                    >
                        <Download size={16} /> Download
                    </button>
                </div>

            </div>

            {/* Event Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 border-b text-gray-700">

                <div className="flex items-center gap-4">
                    <h1 className="font-semibold">Event Date:</h1>
                    <CalendarDays className="text-blue-600" size={18} />
                    <span>
                        {new Date(event.date_from).toLocaleDateString()} - {new Date(event.date_to).toLocaleDateString()}
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <h1 className="font-semibold">Event Time:</h1>
                    <Clock className="text-blue-600" size={18} />
                    <span>{event.time_from} - {event.time_to}</span>
                </div>

            </div>

            {/* Ticket ID + Price */}
            <div className="p-6 border-b flex justify-between items-center">
                <h2 className="font-semibold text-gray-800">Ticket #{ticket._id.slice(-6).toUpperCase()}</h2>
                <p className="text-xl font-bold text-indigo-600">₹{ticket.total_price}</p>
            </div>

            {/* Customer + Ticket Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 border-b">
                {/* Customer */}
                <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Customer Information</h3>
                    <p><span className="font-semibold">Name:</span> {ticket.name}</p>
                    <p><span className="font-semibold">Email:</span> {ticket.email}</p>
                    <p><span className="font-semibold">Phone:</span> {ticket.phone}</p>
                    <p><span className="font-semibold">Locations:</span> {ticket.address}</p>
                </div>

                {/* Ticket Details */}
                <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Ticket Details</h3>
                    <p><span className="font-semibold">Title:</span> {variant.title}</p>
                    <p><span className="font-semibold">Quantity:</span> {ticket.quantity}</p>
                    <p><span className="font-semibold">Price:</span> ₹{ticket.price}</p>
                    <p><span className="font-semibold">Capacity:</span> {variant.capacity}</p>

                </div>
            </div>

            {/* Price Breakdown */}
            <div className="p-6 border-b">
                <h3 className="font-semibold text-gray-800 mb-3">Price Breakdown</h3>
                <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between"><span>Subtotal</span><span>₹{ticket.price}</span></div>
                    <div className="flex justify-between"><span>Tax</span><span>₹{ticket.tax}</span></div>
                    <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{ticket.total_price}</span></div>
                </div>
            </div>



        </div>
    );
}
