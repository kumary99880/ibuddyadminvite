import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';

export default function CreateEventTicket({ tickets, onCreate, eventEditingTicket }) {
    const userId = localStorage.getItem('uid');
    const [ticket, setTicket] = useState(null)
    const [events, setEvents] = useState(null)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
        watch
    } = useForm({
        defaultValues: {
            event_id: tickets._id,
            user_id: userId,
            event_ticket_variant: "",
            price: "",
            quantity: "",
            tax: "",
            discount: "",
            name: "",
            email: "",
            phone: "",
            address: "",
            status: "pending",
        }
    });



    const fetchTickets = async () => {
        try {
            const res = await axios.get(
                `${import.meta.env.VITE_BASE_URL}/admin/events-ticket-variants`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            setTicket(res.data.data || []);

        } catch (err) {
            console.error("Error fetching tickets", err);
            setError(err.response?.data?.message || "Failed to fetch tickets");
        }
    }

    const getEvents = async () => {
        try {
          
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/events', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                }
            })
            const jsonRes = response.data
            console.log('events123', jsonRes)
            if (jsonRes.success) {
                setEvents(jsonRes.data)
            }
        } catch (error) {
            console.error(error)
        }
    }



    useEffect(() => {
        fetchTickets();
        getEvents();
    }, []);

        //  console.log('events', events)

    // 👇 Reset form values when editing
    useEffect(() => {
        if (eventEditingTicket) {
            reset({
                event_id: eventEditingTicket.event_id,
                user_id: eventEditingTicket.user_id,
                event_ticket_variant: eventEditingTicket.event_ticket_variant,
                price: eventEditingTicket.price,
                quantity: eventEditingTicket.quantity,
                tax: eventEditingTicket.tax,
                discount: eventEditingTicket.discount,
                name: eventEditingTicket.name,
                email: eventEditingTicket.email,
                phone: eventEditingTicket.phone,
                address: eventEditingTicket.address,
                status: eventEditingTicket.status,
            });
        }
    }, [eventEditingTicket, reset]);

    const onSubmit = async (data) => {
        try {
        
            const total = (data.price * data.quantity) + (data.tax || 0) - (data.discount || 0);
            data.total_price = total;

            let res;
            if (eventEditingTicket) {
              
                res = await axios.put(
                    `${import.meta.env.VITE_BASE_URL}/admin/event-tickets/${eventEditingTicket._id}`,
                    data,
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + localStorage.getItem("token"),
                        },
                    }
                );
                toast.success(res.data.message || "Booking updated successfully!");
            } else {
                // CREATE booking
                res = await axios.post(
                    `${import.meta.env.VITE_BASE_URL}/admin/event-tickets`,
                    data,
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + localStorage.getItem("token"),
                        },
                    }
                );
                toast.success(res.data.message || "Ticket booked successfully!");
            }

            reset();
            onCreate?.();
        } catch (err) {
            console.log(err);
            toast.error(err.response?.data?.message || "Something went wrong");
        }
    };

    const quantity = watch("quantity") || 1;
    const price = watch("price") || 0;
    const tax = watch("tax") || 0;
    const discount = watch("discount") || 0;
    const liveTotal = (price * quantity) + tax - discount;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                    <input
                        type="text"
                        {...register("name", { required: "Name is required" })}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                    <input
                        type="email"
                        {...register("email", { required: "Email is required" })}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="Enter your email"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>

                {/* Address */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Address</label>
                    <textarea
                        {...register("address")}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="Enter your address"
                    />
                </div>

                {/* Phone */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                    <input
                        type="tel"
                        {...register("phone", { required: "Phone is required" })}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder="Enter your phone"
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                </div>




                {/* Right */}

                {/* Quantity */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Quantity</label>
                    <input
                        type="number"
                        min="1"
                        {...register("quantity", { valueAsNumber: true })}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder='Enter quantity'
                    />
                </div>

                {/* Discount */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Discount</label>
                    <input
                        type="number"
                        min="1"
                        {...register("discount", { valueAsNumber: true })}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder='Enter discount'
                    />
                </div>

                {/* Tax */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Tax</label>
                    <input
                        type="number"
                        min="1"
                        {...register("tax", { valueAsNumber: true })}
                        className="w-full border rounded-lg px-4 py-3"
                        placeholder='Enter tax'
                    />
                </div>

                {/* Price (readonly) */}
                <div>
                    <label className="block text-gray-700 font-semibold mb-2">Price (₹)</label>
                    <input
                        type="number"
                        {...register("price")}
                        className="w-full border rounded-lg px-4 py-3 "
                        placeholder='Enter price'

                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                        Select Events
                    </label>
                    <select
                        {...register("event_ticket_variant", { required: "Please select a ticket variant" })}
                        className="w-full border px-4 py-2 rounded"
                        defaultValue=""
                    >
                        <option value="" disabled>
                            -- Select a variant --
                        </option>
                        {events?.docs?.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.title}
                            </option>
                        ))}
                    </select>
                    {errors.event_ticket_variant && (
                        <p className="text-red-500 text-sm mt-1">{errors.event_ticket_variant.message}</p>
                    )}
                </div>


                <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                        Select Ticket Variant
                    </label>
                    <select
                        {...register("event_ticket_variant", { required: "Please select a ticket variant" })}
                        className="w-full border px-4 py-2 rounded"
                        defaultValue=""
                    >
                        <option value="" disabled>
                            -- Select a variant --
                        </option>
                        {ticket?.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.title}
                            </option>
                        ))}
                    </select>
                    {errors.event_ticket_variant && (
                        <p className="text-red-500 text-sm mt-1">{errors.event_ticket_variant.message}</p>
                    )}
                </div>


            </div>




            {/* Live Total */}
            <div className="text-lg font-bold text-gray-800">
                Total: ₹{liveTotal}
            </div>
            {/* Submit */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#CE0058] to-pink-600 text-white font-bold py-4 rounded-lg transition-all hover:scale-105"
            >
                {isSubmitting ? "Processing..." : eventEditingTicket ? "Update Booking" : "Book Ticket"}
            </button>
        </form>
    );
}
