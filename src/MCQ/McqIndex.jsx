import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Calendar, Edit, Filter, Plus, Search, Trash } from "lucide-react";

import Pagination from "../components/Pagination";


import PrimaryButton from "../components/PrimaryButton";
import Modal from "../components/Modal";
import TableHead from "../components/TableHead";
import TableCell from "../components/TableCell";

import CreateMCQ from "./CreateMCQ";

export default function McqIndex() {
    const {
        register,
        control,
        handleSubmit,
        watch,
        formState: { errors },
        reset,
    } = useForm({
        defaultValues: {
            title: "",
            choices: [""],
            answer: "",
        },
    });








    const [mcq, setMcq] = useState({});
    const [loading, setLoading] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const [modal, setModal] = useState(false);
    const [editMcq, setEditMcq] = useState(null);
    const [showModal, setShowModal] = useState(false)

    // Fetch all mcq
    const getMcq = async (page = 1) => {
        try {
            setLoading(true);
            const params = Object.fromEntries(searchParams.entries());
            params.page = page;

            const response = await axios.get(
                import.meta.env.VITE_BASE_URL + "/admin/mcq",
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                    params: params,
                }
            );
            if (response.data.success) {
                setMcq(response.data.data);
            } else {
                toast.error(response.data.message || "Failed to fetch mcq");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMcq(searchParams.get("page") || 1);
    }, [searchParams]);

    // Handle Create or Update


    // Open modal and prefill form for edit
    const handleEdit = (mcq) => {
        setEditMcq(mcq);
        reset({
            title: mcq.title,
            choices: mcq.choices,
            answer: mcq.answer,
        });
        setShowModal(true);
    };

    // Delete mcq
    const deleteMcq = async (id) => {
        if (!window.confirm("Are you sure you want to delete this mcq?")) return;
        try {
            const res = await axios.delete(
                `${import.meta.env.VITE_BASE_URL}/admin/mcq/${id}`,
                {
                    headers: { Authorization: "Bearer " + localStorage.getItem("token") },
                }
            );
            if (res.data.success) {
                toast.success("MCQ deleted successfully");
                getMcq();
            } else {
                toast.error(res.data.message || "Failed to delete");
            }
        } catch (err) {
            console.error(err);
            toast.error("Something went wrong");
        }
    };



    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            setLoading(true);
            const res = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/upload-mcq`,
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                }
            );

            console.log("Upload response:", res.data);
            toast.success(res.data.message);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Upload failed");
        } finally {
            setLoading(false);
            e.target.value = null; // reset input so the same file can be uploaded again
        }
    };



    const onSubmitFilter = async (data) => {


        const newParams = new URLSearchParams(searchParams.toString());
        newParams.set('page', 1)

        newParams.set('search', data.search)
        newParams.set('label', data.label)


        setSearchParams(newParams)
    }


    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">MCQ Management</h1>
                <div className="flex gap-4">
                    <label className="btn btn-primary">
                        {loading ? "Uploading..." : "Bulk Uploads"}
                        <input
                            type="file"
                            accept=".xlsx, .xls"
                            style={{ display: "none" }}
                            onChange={handleFileChange}
                        />
                    </label>

                    <button
                        onClick={() => {
                            setEditMcq(null);

                            setShowModal(true);
                        }}
                        className="btn btn-primary flex items-center gap-2"
                    >
                        <Plus size={16} /> Create MCQ
                    </button>
                </div>

            </div>

            {/* Filters Card */}
            <div className="card bg-base-200">
                <div className="card-body">
                    <div className="flex items-center justify-between gap-3 mb-4">
                        <div className='flex gap-4 items-center'>
                            <Filter className="text-primary" size={20} />
                            <h2 className="card-title">Filter MCQ</h2>
                        </div>



                    </div>

                    <form onSubmit={handleSubmit(onSubmitFilter)} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Search */} <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Search size={16} />
                                        Search MCQ </span>
                                </label>
                                <input type="text" placeholder="Search MCQ..." className="input input-bordered w-full" {...register("search")} />
                            </div> {/* Label Filter */} <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium flex items-center gap-2">
                                        <Calendar size={16} /> Label </span>
                                </label>
                                <select className="select select-bordered w-full" {...register("label")} >
                                    <option value="All">All</option>
                                    <option value="Easy">Easy</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Difficult">Difficult</option>
                                </select>
                            </div>
                            {/* Apply Filters */}
                            <div className="form-control flex justify-end mt-6">
                                <button type="submit" className="btn w-full btn-primary flex items-center gap-2">
                                    <Search size={16} /> Apply Filters
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {/* Table */}
            <div className="card bg-base-200 shadow-lg">
                <div className="card-body p-0">
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="table table-zebra w-full">
                                <thead className="bg-primary text-primary-content">
                                    <tr>
                                        <TableHead className="text-white">Title</TableHead>
                                        <TableHead className="text-white">Choice</TableHead>
                                        <TableHead className="text-white">Answer</TableHead>
                                        <TableHead className="text-white">Label</TableHead>
                                        <TableHead className="text-white">Created At</TableHead>
                                        <TableHead className="text-white">Actions</TableHead>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mcq?.docs?.length > 0 ? (
                                        mcq.docs.map((item) => (
                                            <tr key={item._id}>
                                                <TableCell>{item.title}</TableCell>
                                                <TableCell>
                                                    {item?.choices?.map((choice, index) => (
                                                        <span key={index}>
                                                            {choice}{index < item.choices.length - 1 ? ", " : ""}
                                                        </span>
                                                    ))}
                                                </TableCell>
                                                <TableCell>{item.answer}</TableCell>
                                                <TableCell>{item.difficulty}</TableCell>
                                                <TableCell>{item.createdAt}</TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <button
                                                            title="Edit"
                                                            onClick={() => handleEdit(item)}
                                                            className="px-3 py-2 rounded text-warning cursor-pointer hover:bg-warning hover:text-warning-content"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>

                                                        <button
                                                            title="Delete"
                                                            onClick={() => deleteMcq(item._id)}
                                                            className="px-3 py-2 rounded text-error cursor-pointer hover:bg-error hover:text-error-content"
                                                        >
                                                            <Trash className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </TableCell>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={6} className="text-center py-6">
                                                No mcq found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Pagination */}
                    {mcq?.docs?.length > 0 && (
                        <div className="border-t border-base-300 p-4">
                            <Pagination data={mcq} />
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <Modal show={showModal} onClose={() => setShowModal(false)}>
                <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold mb-3">
                            {editMcq ? "Edit MCQ" : "Create MCQ"}
                        </h2>
                        <p className="text-gray-600 text-lg">Configure your MCQ details</p>
                    </div>


                    <CreateMCQ
                        onCreate={() => {
                            setShowModal(false)
                        }}
                        onUpdate={()=>{
                            getMcq(1)
                        }}
                        editMcq={editMcq}
                        setShowModal={setShowModal}

                    />
                </div>
            </Modal>
        </div>
    );
}
