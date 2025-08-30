import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router";
import TableCell from "../components/TableCell";
import Modal from "../components/Modal";
import InputLabel from "../components/InputLabel";
import Select from "../components/Select";
import { Edit, DollarSign, Users, Calendar, IndianRupee, Eye, Edit2, SquarePen, Delete } from "lucide-react";
import { useForm } from "react-hook-form";
import { Switch } from "@headlessui/react";
import ImageVarinatUpload from "./ImageVarinatUpload";
import ImageGallery from "./ImageGallery";

export function EventView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [ticketVisible, setTicketVisible] = useState(false);
  const [bookingTricket, setBookingTricket] = useState(false);
  const [status, setStatus] = useState("");
  const [enable, setEnable] = useState("");
  const [showChangeEventModal, setShowChangeEventModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [selectEvent, setSelectEvent] = useState(null);
  const [images, setImages] = useState([]);


  const statuses = ["Approved", "Rejected", "Under Review"];
  const [tickets, setTickets] = useState([]);


  const [events, setEvents] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      event: id,
      title: "",
      capacity: "",
      price: ""
    }
  });




  const onSubmit = async (data) => {
    try {
      let res;

      if (editingTicket) {
        // UPDATE
        res = await axios.put(
          `${import.meta.env.VITE_BASE_URL}/admin/events-tricket/${editingTicket._id}`,
          data,   // ✅ no { data }
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        toast.success(res.data.message || "Ticket Variant updated!");
        setBookingTricket(false);
        fetchTickets();

      } else {
        // CREATE
        res = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/admin/events-tricket`,
          data,   // ✅ no { data }
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + localStorage.getItem("token"),
            },
          }
        );
        toast.success(res.data.message || "Event Ticket Variant created!");
        fetchTickets();
        reset();
      }

    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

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

  useEffect(() => {

    getViewEvent();
    fetchImages();


  }, []);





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
        setEnable(jsonRes.data.enable)
        setStatus(jsonRes.data.status);
      } else {
        toast.error("Failed to fetch event details.");
      }
    } catch (error) {
      console.error("Error fetching event:", error);
      const data = error.response?.data;
      toast.error(data?.message || "Something went wrong");
    }
  };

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

        const updatedStatus =
          response.data.data?.status || response.data.status || status;

        // Update event immediately in UI
        setEvent((prev) => ({
          ...prev,
          status: updatedStatus,
        }));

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

        setEvent((prev) => ({
          ...prev,
          enable: updateEnable,
        }));

        setEnable(updateEnable);
        getViewEvent()

      }
    } catch (error) {
      console.error("Error updating enable:", error);
      toast.error("Error updating enable");
    } finally {
      setLoading(false);
    }
  };


  const HandleTricketDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this ticket?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/admin/events-tricket/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      toast.success("Ticket deleted successfully!");
      fetchTickets();

    } catch (error) {
      console.error("Error deleting ticket:", error);
      alert("Failed to delete ticket. Please try again.");
    }
  };
  return (
    <>
      {event && (
        <div className="bg-white rounded">


          <table className="w-full">
            <tbody>
              <tr>
                <TableCell className="font-semibold">Image</TableCell>
                <TableCell>
                  <img
                    className="w-40 h-28 rounded"
                    src={event.image}
                    alt={event.title}
                  />
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Title</TableCell>
                <TableCell>{event.title}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Phone</TableCell>
                <TableCell>{event.phone}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Description</TableCell>
                <TableCell>
                  <div
                    dangerouslySetInnerHTML={{ __html: event.description }}
                  ></div>
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Status</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm font-medium ${status === "Approved"
                        ? "bg-green-500"
                        : status === "Under Review"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                        }`}
                    >
                      {status}
                    </span>
                    <Edit
                      size={18}
                      className="text-blue-600 cursor-pointer"
                      onClick={() => setShowChangeEventModal(true)}
                    />
                  </div>
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Enable</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={enable === 1}
                      onChange={() => {
                        if (status !== "Approved") {
                          toast.error("Cannot enable event unless it is Approved.");
                          return;
                        }
                        handleEnabledChange();
                      }}
                      className={`group inline-flex h-6 w-11 items-center rounded-full transition 
    ${enable === 1 ? "bg-[#CE0058]" : "bg-gray-200"}`}
                    >
                      <span
                        className={`${enable === 1 ? "translate-x-6" : "translate-x-1"
                          } inline-block h-4 w-4 transform rounded-full bg-white transition`}
                      />
                    </Switch>


                  </div>
                </TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Latitude</TableCell>
                <TableCell>{event.lat}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Longitude</TableCell>
                <TableCell>{event.lng}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold">Created At</TableCell>
                <TableCell>{event.createdAt}</TableCell>
              </tr>

              <tr>
                <TableCell className="font-semibold"> Add Tickets Event</TableCell>
                <TableCell>
                  <button
                    onClick={() => {
                      reset({
                        title: "",
                        capacity: "",
                        price: ""
                      });
                      setBookingTricket(!bookingTricket)

                    }}


                    className=" bg-[#CE0058] cursor-pointer text-white px-4 py-2 rounded transition"
                  >
                    Add Tickets Variant
                  </button>
                </TableCell>
              </tr>



              <tr>
                <TableCell className="font-semibold">Event Tickets</TableCell>
                <TableCell>
                  <button
                    onClick={() => {
                      fetchTickets();
                      setTicketVisible(!ticketVisible)

                    }}


                    className=" bg-[#CE0058] cursor-pointer text-white px-4 py-2 rounded transition"
                  >{
                      ticketVisible ? 'Hide Tickets' : 'View Event Tickets'
                    }

                  </button>
                </TableCell>
              </tr>
            </tbody>
          </table>
        </div >
      )
      }

      <ImageVarinatUpload variantId={id} fetchImages={fetchImages} />
      <ImageGallery setImages={setImages} images={images} fetchImages={fetchImages} />



      {
        ticketVisible && (
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tickets.map((ticket, index) => (
              <div
                key={ticket._id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="p-2">
                  <div className="flex justify-between items-center ">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {ticket.title}
                    </h3>
                    <button
                      onClick={() => {
                        reset({
                          title: "",
                          capacity: "",
                          price: ""
                        });
                        setBookingTricket(!bookingTricket);
                      }}
                      className="text-sm   px-3 py-1 bg-[#CE0058] text-white cursor-pointer rounded">
                      Add Tricket
                    </button>
                  </div>

                  <p className="mt-2 text-gray-600 text-sm">
                    Event:{" "}
                    <span className="font-medium">
                      {ticket?.event?.title}
                    </span>
                  </p>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-gray-700">

                      <IndianRupee className="w-5 h-5 text-green-500" />
                      <span className="font-medium">{ticket.price}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users className="w-5 h-5 text-blue-500" />
                      <span>{ticket.capacity} Seats</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-5 h-5 text-purple-500" />
                      <span>{ticket.createdAt}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end gap-3">
                    <button
                      onClick={() => {

                        setEditingTicket(ticket);

                        reset({
                          title: ticket.title,
                          event: event._id,
                          price: ticket.price,
                          capacity: ticket.capacity
                        });
                        setBookingTricket(true);
                      }}
                      className="px-4 py-2  text-blue-700 text-sm cursor-pointer rounded-lg hover:bg-blue-700 hover:text-white">
                      <SquarePen size={18} />
                    </button>
                    <button
                      onClick={() => HandleTricketDelete(ticket._id)}
                      className="px-4 py-2  text-red-600 text-sm rounded-lg cursor-pointer hover:bg-red-500 hover:text-white">
                      <Delete />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      }


      {/* Booking Tricket form */}

      <Modal
        show={bookingTricket}
        onClose={() => setBookingTricket(false)}
      >
        <div className="max-w-lg mx-auto bg-white  rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-6 text-center text-[#CE0058]">
            Create Event Ticket Variant
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">Title</label>
              <input
                type="text"
                {...register("title", { required: "Title is required" })}
                className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-400 outline-none"
                placeholder="Enter ticket title"
              />
              {errors.title && (
                <p className="text-red-500 text-sm">{errors.title.message}</p>
              )}
            </div>



            {/* Price */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">Price</label>
              <input
                type="number"
                {...register("price", {
                  required: "Price is required",
                  valueAsNumber: true,
                })}
                className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-400 outline-none"
                placeholder="Enter price"
              />
              {errors.price && (
                <p className="text-red-500 text-sm">{errors.price.message}</p>
              )}
            </div>

            {/* Capacity */}
            <div>
              <label className="block text-gray-600 font-medium mb-2">Capacity</label>
              <input
                type="number"
                {...register("capacity", {
                  required: "Capacity is required",
                  valueAsNumber: true,
                })}
                className="w-full border rounded-lg px-4 py-2 focus:ring focus:ring-blue-400 outline-none"
                placeholder="Enter capacity"
              />
              {errors.capacity && (
                <p className="text-red-500 text-sm">{errors.capacity.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#CE0058] text-white font-medium py-2 px-4 rounded-lg cursor-pointer transition duration-200 "
            >
              {editingTicket ? "Ticket Variant updated" : "Create Ticket Variant"}
            </button>
          </form>
        </div>
      </Modal>


      {/* Status Change Modal */}
      <Modal
        show={showChangeEventModal}
        onClose={() => setShowChangeEventModal(false)}
      >
        <div className="p-4">
          <h3 className="font-semibold mb-4">Update Event Status</h3>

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
            className="bg-[#CE0058] text-white px-4 py-2 rounded cursor-pointer disabled:opacity-50"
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
