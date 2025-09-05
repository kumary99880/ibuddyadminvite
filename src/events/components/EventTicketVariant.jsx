import React from 'react';
import { 
  IndianRupee, 
  Users, 
  Calendar, 
  Edit2, 
  Trash2, 
  Ticket,
  Clock
} from 'lucide-react';

const EventTicketVariant = ({ ticket, event, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 group hover:scale-105">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#CE0058] via-pink-600 to-purple-600 p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <Ticket className="text-white" size={24} />
            </div>
            <div className="text-right">
              <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-white text-sm font-medium">Ticket Variant</span>
              </div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-2 leading-tight">{ticket.title}</h3>
          <p className="text-pink-100 text-sm font-medium">
            {event?.title || 'Event Ticket'}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        {/* Price and Capacity */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          <div className="text-center">
            <div className="bg-green-50 p-4 rounded-2xl border border-green-100 mb-3">
              <IndianRupee className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-green-800">
                {formatPrice(ticket.price)}
              </div>
            </div>
            <p className="text-gray-600 font-medium">Price</p>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 mb-3">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-blue-800">
                {ticket.capacity}
              </div>
            </div>
            <p className="text-gray-600 font-medium">Capacity</p>
          </div>
        </div>

        {/* Metadata */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <Calendar className="w-5 h-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500 font-medium">Created</p>
              <p className="text-gray-800 font-semibold">{formatDate(ticket.createdAt)}</p>
            </div>
          </div>
          
          {ticket.updatedAt !== ticket.createdAt && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Clock className="w-5 h-5 text-gray-500" />
              <div>
                <p className="text-sm text-gray-500 font-medium">Last Updated</p>
                <p className="text-gray-800 font-semibold">{formatDate(ticket.updatedAt)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => onEdit(ticket)}
            className="flex-1 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-blue-700 py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 font-semibold border border-blue-200 hover:border-blue-300 group/btn"
          >
            <Edit2 size={18} className="group-hover/btn:scale-110 transition-transform" />
            Edit
          </button>
          <button
            onClick={() => onDelete(ticket._id)}
            className="flex-1 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-700 py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 font-semibold border border-red-200 hover:border-red-300 group/btn"
          >
            <Trash2 size={18} className="group-hover/btn:scale-110 transition-transform" />
            Delete
          </button>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#CE0058]/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
};

export default EventTicketVariant;