import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router";
import Modal from "../components/Modal";
import InputLabel from "../components/InputLabel";
import Select from "../components/Select";
import { 
  Edit, 
  DollarSign, 
  Users, 
  Calendar, 
  IndianRupee, 
  Eye, 
  Edit2, 
  SquarePen, 
  Delete, 
  MapPin, 
  Phone, 
  Clock, 
  Image as ImageIcon, 
  Plus, 
  Ticket,
  ExternalLink,
  Globe,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import {
  Edit,
  DollarSign,
  Users,
  Calendar,
  IndianRupee,
  Eye,
  Edit2,
  SquarePen,
  Delete,
  MapPin,
  Phone,
  Clock,
  Image as ImageIcon,
  Plus,
  Ticket,
  ExternalLink,
  Globe,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { useForm } from "react-hook-form";
import { Switch } from "@headlessui/react";
import ImageVarinatUpload from "./ImageVarinatUpload";
import ImageGallery from "./ImageGallery";
import EventTicketVariant from "./components/EventTicketVariant";
import CreateTicketEventVariant from "./components/CreateTicketEventVariant";
import EventTicketVariant from "./components/EventTicketVariant";
import CreateTicketEventVariant from "./components/CreateTicketEventVariant";
import CreateEventTricket from "./components/CreateEventTricket";

export function EventView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [ticketVisible, setTicketVisible] = useState(false);
  const [bookingTicket, setBookingTicket] = useState(false);
  const [bookingTicket, setBookingTicket] = useState(false);
  const [eventBookingTicket, setEventBookingTicket] = useState(false);
  const [status, setStatus] = useState("");
  const [enable, setEnable] = useState("");
  const [showChangeEventModal, setShowChangeEventModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [eventEditingTicket, setEventEditingTicket] = useState(null);
  const [images, setImages] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [eventTricket, setEventTricket] = useState([]);

  const statuses = ["Approved", "Rejected", "Under Review"];

  const fetchImages = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/images/${id}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }
      );
      setImages(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };



  const fetchTickets = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/events-tricket/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      setTickets(res.data.data);
    } catch (err) {
      console.error("Error fetching tickets", err);
    }
  };
  

  const getViewEvent = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/admin/events/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      const jsonRes = response.data;
      if (jsonRes.success) {
        setEvent(jsonRes.data);
        setEnable(jsonRes.data.enable);
        setEnable(jsonRes.data.enable);
        setStatus(jsonRes.data.status);
        // Set tickets from API response if available
        if (jsonRes.data.eventTicketVariants) {
          setTickets(jsonRes.data.eventTicketVariants);
        }
        setEventTricket(jsonRes.data.eventTickets);
        // Set tickets from API response if available


        if (jsonRes.data.eventImage) {
          setImages(jsonRes.data.eventImage);
        }

        if (jsonRes.data.eventTicketVariants) {
          setTickets(jsonRes.data.eventTicketVariants);
        }
      } else {
        toast.error("Failed to fetch event details.");
      }
    } catch (error) {
      console.error("Error fetching event:", error);
      const data = error.response?.data;
      toast.error(data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    getViewEvent();
    fetchImages();
  }, []);



  useEffect(() => {
    getViewEvent();

  }, []);



  const handleStatusChange = async () => {
    if (!event) return;

    try {
      setLoading(true);
      const response = await axios.put(
        `${import.meta.env.VITE_BASE_URL}/admin/events-status/${event._id}`,
        { status },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        const updatedStatus = response.data.data?.status || response.data.status || status;
        setEvent((prev) => ({ ...prev, status: updatedStatus }));
        const updatedStatus = response.data.data?.status || response.data.status || status;
        setEvent((prev) => ({ ...prev, status: updatedStatus }));
        setStatus(updatedStatus);
        setShowChangeEventModal(false);
      } else {
        toast.error(response.data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Error updating status");
    } finally {
      setLoading(false);
    }
  };

  const handleEnabledChange = async () => {
    if (!event) return;

    try {
      setLoading(true);
      const response = await axios.put(
        `${import.meta.env.VITE_BASE_URL}/admin/events-enable/${event._id}`,
        { enable: enable === 1 ? 0 : 1 },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        const updateEnable = response.data.data?.enable ?? enable;
        setEvent((prev) => ({ ...prev, enable: updateEnable }));
        setEvent((prev) => ({ ...prev, enable: updateEnable }));
        setEnable(updateEnable);
        getViewEvent();
        getViewEvent();
      }
    } catch (error) {
      console.error("Error updating enable:", error);
      toast.error("Error updating enable");
    } finally {
      setLoading(false);
    }
  };

  const handleTicketDelete = async (ticketId) => {
  const handleTicketDelete = async (ticketId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/admin/events-ticket-variants/${ticketId}`, {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/admin/events-ticket-variants/${ticketId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      toast.success("Ticket deleted successfully!");
      fetchTickets();
      getViewEvent(); // Refresh to get updated ticket list
      getViewEvent(); // Refresh to get updated ticket list
    } catch (error) {
      console.error("Error deleting ticket:", error);
      toast.error("Failed to delete ticket. Please try again.");
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <CheckCircle className="w-5 h-5" />;
      case "Rejected":
        return <XCircle className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-500 text-white";
      case "Rejected":
        return "bg-red-500 text-white";
      default:
        return "bg-yellow-500 text-black";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!event) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#CE0058]"></div>
      </div>
    );
  }

      toast.error("Failed to delete ticket. Please try again.");
    }
  };


  // const handleEventTicketDelete = async (ticketId) => {
  //   const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
  //   if (!confirmDelete) return;

  //   try {
  //     await axios.delete(`${import.meta.env.VITE_BASE_URL}/admin/event-tickets/${ticketId}`, {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem('token')}`
  //       }
  //     });
  //     toast.success("Event Ticket deleted successfully!");
  //     fetchTickets();
  //     getViewEvent();
  //   } catch (error) {
  //     console.error("Error deleting ticket:", error);
  //     toast.error("Failed to delete ticket. Please try again.");
  //   }
  // };

  // const handleEventTicketEdit = (id) => {
  //   const ticketToEdit = eventTricket.find((t) => t._id === id);

  //   if (ticketToEdit) {
  //     setEventEditingTicket(ticketToEdit);
  //     setEventBookingTicket(true); // 
  //   }
  // };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <CheckCircle className="w-5 h-5" />;
      case "Rejected":
        return <XCircle className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-500 text-white";
      case "Rejected":
        return "bg-red-500 text-white";
      default:
        return "bg-yellow-500 text-black";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!event) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#CE0058]"></div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto p-6 space-y-8">
          {/* Enhanced Header Section */}
          <div className="bg-gradient-to-br from-[#CE0058] via-pink-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex flex-col xl:flex-row gap-8">
              <div className="flex-shrink-0">
                <div className="relative group">
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto p-6 space-y-8">
          {/* Enhanced Header Section */}
          <div className="bg-gradient-to-br from-[#CE0058] via-pink-600 to-purple-700 rounded-3xl p-8 text-white shadow-2xl">
            <div className="flex flex-col xl:flex-row gap-8">
              <div className="flex-shrink-0">
                <div className="relative group">
                  <img
                    className="w-96 h-72 rounded-2xl object-cover shadow-2xl transition-transform group-hover:scale-105"
                    className="w-96 h-72 rounded-2xl object-cover shadow-2xl transition-transform group-hover:scale-105"
                    src={event.image}
                    alt={event.title}
                  />
                  <div className="absolute inset-0 bg-black/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
              
              <div className="flex-1 space-y-6">
                <div>
                  <h1 className="text-5xl font-bold mb-4 leading-tight">{event.title}</h1>
                  <p className="text-xl text-pink-100 font-medium">{event.slug}</p>
                </div>
                
                <div className="flex flex-wrap items-center gap-4">
                  <div className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 ${getStatusColor(status)}`}>
                    {getStatusIcon(status)}
                    {status}
                  <div className="absolute inset-0 bg-black/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div>
                  <h1 className="text-5xl font-bold mb-4 leading-tight">{event.title}</h1>
                  <p className="text-xl text-pink-100 font-medium">{event.slug}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className={`px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 ${getStatusColor(status)}`}>
                    {getStatusIcon(status)}
                    {status}
                  </div>
                  <button
                    onClick={() => setShowChangeEventModal(true)}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 font-medium hover:scale-105"
                  >
                    <Edit size={18} />
                    Change Status
                  </button>
                </div>
                
                <div className="flex items-center gap-6">
                  <span className="text-xl font-semibold">Event Status:</span>
                  <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowChangeEventModal(true)}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-full transition-all duration-300 flex items-center gap-2 font-medium hover:scale-105"
                  >
                    <Edit size={18} />
                    Change Status
                  </button>
                </div>

                {/* Hello */}
                <div className="flex items-center gap-6">
                  <span className="text-xl font-semibold">Event Status:</span>
                  <div className="flex items-center gap-4">
                    <Switch
                      checked={enable === 1}
                      onChange={() => {
                        if (status !== "Approved") {
                          toast.error("Cannot enable event unless it is Approved.");
                          return;
                        }
                        handleEnabledChange();
                      }}
                      className={`group inline-flex h-10 w-20 items-center rounded-full transition-all duration-300 ${
                        enable === 1 ? "bg-green-400" : "bg-gray-400"
                      }`}
                      className={`group inline-flex h-10 w-20 items-center rounded-full transition-all duration-300 ${enable === 1 ? "bg-green-400" : "bg-gray-400"
                        }`}
                    >
                      <span
                        className={`${
                          enable === 1 ? "translate-x-11" : "translate-x-1"
                        } inline-block h-8 w-8 transform rounded-full bg-white transition-all duration-300 shadow-lg`}
                        className={`${enable === 1 ? "translate-x-11" : "translate-x-1"
                          } inline-block h-8 w-8 transform rounded-full bg-white transition-all duration-300 shadow-lg`}
                      />
                    </Switch>
                    <span className="text-xl font-medium">{enable === 1 ? "Enabled" : "Disabled"}</span>
                    <span className="text-xl font-medium">{enable === 1 ? "Enabled" : "Disabled"}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-3 text-pink-100">
                      <Calendar className="w-5 h-5" />
                      <span className="font-medium">Event Duration</span>
                    </div>
                    <p className="text-white font-semibold mt-1">
                      {formatDate(event.date_from)} - {formatDate(event.date_to)}
                    </p>
                    <p className="text-pink-100 text-sm">
                      {formatTime(event.time_from)} - {formatTime(event.time_to)}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-3 text-pink-100">
                      <Calendar className="w-5 h-5" />
                      <span className="font-medium">Event Duration</span>
                    </div>
                    <p className="text-white font-semibold mt-1">
                      {formatDate(event.date_from)} - {formatDate(event.date_to)}
                    </p>
                    <p className="text-pink-100 text-sm">
                      {formatTime(event.time_from)} - {formatTime(event.time_to)}
                    </p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-3 text-pink-100">
                      <Phone className="w-5 h-5" />
                      <span className="font-medium">Contact</span>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="flex items-center gap-3 text-pink-100">
                      <Phone className="w-5 h-5" />
                      <span className="font-medium">Contact</span>
                    </div>
                    <p className="text-white font-semibold mt-1">{event.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Event Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Location & Details */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <MapPin className="text-[#CE0058]" size={28} />
                Location & Details
              </h2>
              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-semibold text-gray-700 mb-2">Coordinates</p>
                  <p className="text-gray-600">Lat: {event.lat}</p>
                  <p className="text-gray-600">Lng: {event.lng}</p>
                  {event.google_link && (
                    <a 
                      href={event.google_link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-[#CE0058] hover:text-pink-700 font-medium"
                    >
                      <Globe size={16} />
                      View on Map
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
                
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-semibold text-gray-700 mb-2">Event Settings</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Booking Enabled:</span>
                      <span className={`font-medium ${
                        event.booking_enabled ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {event.booking_enabled ? 'Yes' : 'No'}
                      </span>
                    <p className="text-white font-semibold mt-1">{event.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Event Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Location & Details */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <MapPin className="text-[#CE0058]" size={28} />
                Location & Details
              </h2>
              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-semibold text-gray-700 mb-2">Coordinates</p>
                  <p className="text-gray-600">Lat: {event.lat}</p>
                  <p className="text-gray-600">Lng: {event.lng}</p>
                  {event.google_link && (
                    <a
                      href={event.google_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-3 text-[#CE0058] hover:text-pink-700 font-medium"
                    >
                      <Globe size={16} />
                      View on Map
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-semibold text-gray-700 mb-2">Event Settings</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Booking Enabled:</span>
                      <span className={`font-medium ${event.booking_enabled ? 'text-green-600' : 'text-red-600'
                        }`}>
                        {event.booking_enabled ? 'Yes' : 'No'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Participation Enabled:</span>
                      <span className={`font-medium ${
                        event.participation_enabled ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {event.participation_enabled ? 'Yes' : 'No'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-semibold text-gray-700 mb-2">Created</p>
                  <p className="text-gray-600">{formatDate(event.createdAt)}</p>
                  <p className="text-sm text-gray-500">Last updated: {formatDate(event.updatedAt)}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <ImageIcon className="text-[#CE0058]" size={28} />
                Event Description
              </h2>
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <div 
                  dangerouslySetInnerHTML={{ __html: event.description }}
                  className="[&>h1]:text-3xl [&>h1]:font-bold [&>h1]:text-gray-800 [&>h1]:mb-4
                           [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-gray-800 [&>h2]:mb-3 [&>h2]:mt-6
                           [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-gray-700 [&>h3]:mb-2 [&>h3]:mt-4
                           [&>p]:mb-4 [&>p]:leading-relaxed
                           [&>ul]:mb-4 [&>ul]:pl-6 [&>li]:mb-2
                           [&>strong]:font-semibold [&>strong]:text-gray-800"
                />
              </div>
            </div>
          </div>

          {/* Enhanced Ticket Management */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3 mb-4 sm:mb-0">
                <Ticket className="text-[#CE0058]" size={32} />
                Ticket Management
              </h2>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    setEditingTicket(null);
                    setBookingTicket(true);
                  }}
                  className="bg-gradient-to-r from-[#CE0058] to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <Plus size={20} />
                  Add Ticket Variant
                </button>
                <button
                  onClick={() => {
                    fetchTickets();
                    setTicketVisible(!ticketVisible);
                  }}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <Eye size={20} />
                  {ticketVisible ? 'Hide Tickets' : 'View Event Tickets'}
                </button>
              </div>
            </div>
            
            {tickets.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-xl p-16 text-center">
                  <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Ticket className="text-gray-400" size={48} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-600 mb-4">No Tickets Available</h3>
                  <p className="text-gray-500 text-lg mb-8">Create your first ticket variant to get started with event bookings.</p>
                  <button
                    onClick={() => {
                      setEditingTicket(null);
                      setBookingTicket(true);
                    }}
                    className="bg-gradient-to-r from-[#CE0058] to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl mx-auto"
                  >
                    <Plus size={20} />
                    Create First Ticket
                  </button>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Participation Enabled:</span>
                      <span className={`font-medium ${event.participation_enabled ? 'text-green-600' : 'text-red-600'
                        }`}>
                        {event.participation_enabled ? 'Yes' : 'No'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="font-semibold text-gray-700 mb-2">Created</p>
                  <p className="text-gray-600">{formatDate(event.createdAt)}</p>
                  <p className="text-sm text-gray-500">Last updated: {formatDate(event.updatedAt)}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <ImageIcon className="text-[#CE0058]" size={28} />
                Event Description
              </h2>
              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                <div
                  dangerouslySetInnerHTML={{ __html: event.description }}
                  className="[&>h1]:text-3xl [&>h1]:font-bold [&>h1]:text-gray-800 [&>h1]:mb-4
                           [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-gray-800 [&>h2]:mb-3 [&>h2]:mt-6
                           [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-gray-700 [&>h3]:mb-2 [&>h3]:mt-4
                           [&>p]:mb-4 [&>p]:leading-relaxed
                           [&>ul]:mb-4 [&>ul]:pl-6 [&>li]:mb-2
                           [&>strong]:font-semibold [&>strong]:text-gray-800"
                />
              </div>
            </div>
          </div>

          {/* Enhanced Ticket Management */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3 mb-4 sm:mb-0">
                <Ticket className="text-[#CE0058]" size={32} />
                Ticket Management
              </h2>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    setEditingTicket(null);
                    setBookingTicket(true);
                  }}
                  className="bg-gradient-to-r from-[#CE0058] to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <Plus size={20} />
                  Add Ticket Variant
                </button>
                <button
                  onClick={() => {
                    fetchTickets();
                    setTicketVisible(!ticketVisible);
                  }}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <Eye size={20} />
                  {ticketVisible ? 'Hide Tickets' : 'View Event Tickets'}
                </button>
              </div>
            </div>

            {tickets.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-xl p-16 text-center">
                <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Ticket className="text-gray-400" size={48} />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {tickets.map((ticket) => (
                    <EventTicketVariant
                      key={ticket._id}
                      ticket={ticket}
                      event={event}
                      onEdit={(ticket) => {
                        setEditingTicket(ticket);
                        setBookingTicket(true);
                      }}
                      onDelete={handleTicketDelete}
                    />
                  ))}
                </div>
              )}
          </div>
                <h3 className="text-2xl font-bold text-gray-600 mb-4">No Tickets Available</h3>
                <p className="text-gray-500 text-lg mb-8">Create your first ticket variant to get started with event bookings.</p>
                <button
                  onClick={() => {
                    setEditingTicket(null);
                    setBookingTicket(true);
                  }}
                  className="bg-gradient-to-r from-[#CE0058] to-pink-600 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl transition-all duration-300 flex items-center gap-3 font-semibold shadow-lg hover:shadow-xl mx-auto"
                >
                  <Plus size={20} />
                  Create First Ticket
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tickets.map((ticket) => (
                  <EventTicketVariant
                    key={ticket._id}
                    ticket={ticket}
                    event={event}
                    onEdit={(ticket) => {
                      setEditingTicket(ticket);
                      setBookingTicket(true);
                    }}
                    onDelete={handleTicketDelete}
                  />
                ))}
              </div>
            )}




          </div>

          {/* Image Management */}
          <div className="space-y-8">
            <ImageVarinatUpload variantId={id} fetchImages={fetchImages} />
            <ImageGallery setImages={setImages} images={images} fetchImages={fetchImages} />
          </div>
        </div>

       
      </div>





          {/* Image Management */}
          <div className="space-y-8">
            <ImageVarinatUpload variantId={id} getViewEvent={getViewEvent} />
            <ImageGallery setImages={setImages} images={images} getViewEvent={getViewEvent} />
          </div>
        </div>


      </div>

      {/* Enhanced Ticket Creation/Edit Modal */}
      <Modal show={bookingTicket} onClose={() => setBookingTicket(false)}>
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="bg-gradient-to-r from-[#CE0058] to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Ticket className="text-white" size={36} />
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-3">
              {editingTicket ? 'Edit Ticket Variant' : 'Create Ticket Variant'}
            </h2>
            <p className="text-gray-600 text-lg">Configure your event ticket details and pricing</p>
          </div>
      {/* Enhanced Ticket Creation/Edit Modal */}
      <Modal show={bookingTicket} onClose={() => setBookingTicket(false)}>
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="bg-gradient-to-r from-[#CE0058] to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Ticket className="text-white" size={36} />
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-3">
              {editingTicket ? 'Edit Ticket Variant' : 'Create Ticket Variant'}
            </h2>
            <p className="text-gray-600 text-lg">Configure your event ticket details and pricing</p>
          </div>

          <CreateTicketEventVariant 
            event={event} 
            editingTicket={editingTicket}
            onCreate={() => {
              setBookingTicket(false);
              setEditingTicket(null);
              fetchTickets();
              getViewEvent();
            }}
          />  
          <CreateTicketEventVariant
            event={event}
            editingTicket={editingTicket}
            onCreate={() => {
              setBookingTicket(false);
              setEditingTicket(null);
              fetchTickets();
              getViewEvent();
            }}
          />
        </div>
      </Modal>

      {/* Enhanced Status Change Modal */}
      <Modal show={showChangeEventModal} onClose={() => setShowChangeEventModal(false)}>
        <div className="max-w-lg mx-auto bg-white rounded-3xl p-10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Edit className="text-white" size={36} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">Update Event Status</h3>
            <p className="text-gray-600 text-lg">Change the approval status of this event</p>
          </div>

          <div className="space-y-6">
            <div>
              <InputLabel className="text-gray-700 font-semibold text-lg mb-3">Status</InputLabel>
              <Select 
                value={status} 
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-6 py-4 text-lg focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
      {/*Event Ticket Creation/Edit Modal */}
      {/* <Modal show={eventBookingTicket} onClose={() => setEventBookingTicket(false)}>
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="bg-gradient-to-r from-[#CE0058] to-pink-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Ticket className="text-white" size={36} />
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-3">
              {editingTicket ? 'Edit Event Tricket' : 'Create Event Tricket'}
            </h2>
            <p className="text-gray-600 text-lg">Configure your event ticket details and pricing</p>
          </div>

          <CreateEventTricket
            event={event}
            eventEditingTicket={eventEditingTicket}
         
            onCreate={() => {
              setEventBookingTicket(false);
              setEditingTicket(null);
              fetchTickets();
              getViewEvent();
            }}


          />
        </div>
      </Modal> */}

      {/* Enhanced Status Change Modal */}
      <Modal show={showChangeEventModal} onClose={() => setShowChangeEventModal(false)}>
        <div className="max-w-lg mx-auto bg-white rounded-3xl p-10 ">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Edit className="text-white" size={36} />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-3">Update Event Status</h3>
            <p className="text-gray-600 text-lg">Change the approval status of this event</p>
          </div>

          <div className="space-y-6">
            <div>
              <InputLabel className="text-gray-700 font-semibold text-lg mb-3 ">Status</InputLabel>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 text-lg focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}

                  >
                    {s}
                  </option>
                ))}
              </Select>
            </div>

            <div className="flex gap-4 pt-6">
              <button
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-4 px-6 rounded-2xl transition-all duration-300 text-lg"
                onClick={() => setShowChangeEventModal(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 disabled:opacity-50 text-lg shadow-lg hover:shadow-xl"
                disabled={loading}
                onClick={handleStatusChange}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Updating...
                  </div>
                ) : (
                  "Update Status"
                )}
              </button>
            </div>
          </div>
            <div className="flex gap-4 pt-6">
              <button
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-4 px-6 rounded-2xl transition-all duration-300 text-lg"
                onClick={() => setShowChangeEventModal(false)}
              >
                Cancel
              </button>
              <button
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 disabled:opacity-50 text-lg shadow-lg hover:shadow-xl"
                disabled={loading}
                onClick={handleStatusChange}
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Updating...
                  </div>
                ) : (
                  "Update Status"
                )}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
