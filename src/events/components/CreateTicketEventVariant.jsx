import axios from 'axios';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { Ticket, IndianRupee, Users, Type } from 'lucide-react';

export default function CreateTicketEventVariant({ event, editingTicket, onCreate }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      event: event._id,
      title: "",
      capacity: "",
      price: ""
    }
  });

  // Reset form when editingTicket changes
  useEffect(() => {
    if (editingTicket) {
      reset({
        event: event._id,
        title: editingTicket.title,
        capacity: editingTicket.capacity,
        price: editingTicket.price
      });
    } else {
      reset({
        event: event._id,
        title: "",
        capacity: "",
        price: ""
      });
    }
  }, [editingTicket, reset, event._id]);

  const onSubmit = async (data) => {
    try {
      let res;

      if (editingTicket) {
        // UPDATE
        res = await axios.put(
          `${import.meta.env.VITE_BASE_URL}/admin/events-tricket/${editingTicket._id}`,
          data,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        toast.success(res.data.message || "Event Ticket Variant updated!");
      } else {
        // CREATE
        res = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/admin/events-ticket-variants`,
          data,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        toast.success(res.data.message || "Event Ticket Variant created!");
      }

      reset();
      onCreate();
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Title Field */}
      <div className="relative">
        <label className="block text-gray-800 font-bold mb-3 text-lg flex items-center gap-2">
          <Type className="w-5 h-5 text-[#CE0058]" />
          Ticket Title
        </label>
        <div className="relative">
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 text-lg focus:border-[#CE0058] focus:outline-none transition-all duration-300 bg-gray-50 hover:bg-white pl-12"
            placeholder="e.g., VIP Pass, General Admission, Early Bird"
          />
          <Ticket className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
        {errors.title && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <span className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">!</span>
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Price Field */}
      <div className="relative">
        <label className="block text-gray-800 font-bold mb-3 text-lg flex items-center gap-2">
          <IndianRupee className="w-5 h-5 text-[#CE0058]" />
          Price (₹)
        </label>
        <div className="relative">
          <input
            type="number"
            min="0"
            step="0.01"
            {...register("price", {
              required: "Price is required",
              valueAsNumber: true,
              min: { value: 0, message: "Price must be positive" }
            })}
            className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 text-lg focus:border-[#CE0058] focus:outline-none transition-all duration-300 bg-gray-50 hover:bg-white pl-12"
            placeholder="Enter ticket price"
          />
          <IndianRupee className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
        {errors.price && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <span className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">!</span>
            {errors.price.message}
          </p>
        )}
      </div>

      {/* Capacity Field */}
      <div className="relative">
        <label className="block text-gray-800 font-bold mb-3 text-lg flex items-center gap-2">
          <Users className="w-5 h-5 text-[#CE0058]" />
          Capacity
        </label>
        <div className="relative">
          <input
            type="number"
            min="1"
            {...register("capacity", {
              required: "Capacity is required",
              valueAsNumber: true,
              min: { value: 1, message: "Capacity must be at least 1" }
            })}
            className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 text-lg focus:border-[#CE0058] focus:outline-none transition-all duration-300 bg-gray-50 hover:bg-white pl-12"
            placeholder="Number of available seats"
          />
          <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
        {errors.capacity && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <span className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">!</span>
            {errors.capacity.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-[#CE0058] via-pink-600 to-purple-600 hover:from-pink-600 hover:via-purple-600 hover:to-purple-700 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-xl hover:shadow-2xl hover:scale-105 transform"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <Ticket size={20} />
              {editingTicket ? "Update Ticket Variant" : "Create Ticket Variant"}
            </div>
          )}
        </button>
      </div>
    </form>
  );
}
