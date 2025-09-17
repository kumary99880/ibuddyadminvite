import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { Eye, Edit, Plus, Calendar, Delete } from "lucide-react"; // ✅ removed Spool
import Pagination from "../components/Pagination";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import InputLabel from "../components/InputLabel";
import TextBox from "../components/TextBox";
import PrimaryButton from "../components/PrimaryButton";
import Modal from "../components/Modal";

export default function PostreportIndex() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const [postReports, setPostReports] = useState({});
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();

    const [modal, setModal] = useState(false);
    const [editingPostReports, setEditingPostReports] = useState(null);

    const onSubmit = async (data) => {
        try {
            if (editingPostReports) {
                // Update
                const response = await axios.put(
                    `${import.meta.env.VITE_BASE_URL}/admin/post-reports/${editingPostReports._id}`,
                    { title: data.title },
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + localStorage.getItem("token"),
                        },
                    }
                );

                if (response.data.success) {
                    toast.success("Spinner updated successfully");
                } else {
                    toast.error("Failed to update Spinner");
                }
            } else {
                // Create
                const response = await axios.post(
                    import.meta.env.VITE_BASE_URL + "/admin/post-reports",
                    { title: data.title },
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + localStorage.getItem("token"),
                        },
                    }
                );

                if (response.data.success) {
                    toast.success('Post Report Remark Create is successfully');
                } else {
                    toast.error("Failed to create Spinner");
                }
            }

            getpostReports(searchParams.get("page") || 1);
            setModal(false);
            setEditingPostReports(null);
            reset(); // clear form
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    const getpostReports = async (page) => {
        try {
            setLoading(true);
            const response = await axios.get(
                import.meta.env.VITE_BASE_URL + "/admin/post-reports?page=" + page,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            );
            setPostReports(response.data.data);
        } catch (error) {
            console.error("Error fetching postReports:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getpostReports(searchParams.get("page") || 1);
    }, [searchParams]);

    const handleEdit = (spinner) => {
        setEditingPostReports(spinner);
        reset({ title: spinner.title });
        setModal(true);
    };

    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        Post Reposts Remark Management
                    </h1>
                    <p className="text-base-content/70 mt-1">
                        Manage and monitor all Post Reposts Remark
                    </p>
                </div>
                <button
                    onClick={() => {
                        setEditingPostReports(null);
                        reset({ title: "" });
                        setModal(true);
                    }}
                    className="btn btn-primary"
                >
                    <Plus size={16} />
                    Create Post Remarks
                </button>
            </div>

            {/* Table */}
            <div className="card bg-base-200 shadow-lg">
                <div className="card-body p-0">
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="table table-zebra">
                                    <thead className="bg-primary text-primary-content">
                                        <tr>
                                            <th className="font-semibold">Title</th>
                                            <th className="font-semibold">Created At</th>
                                            <th className="font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {postReports?.docs?.map((item) => (
                                            <tr key={item._id} className="hover">
                                                <td>
                                                    <div className="font-bold text-md">{item.title}</div>
                                                </td>
                                                
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={12} className="text-gray-500" />
                                                        <span className="text-sm">
                                                            {new Date(item.createdAt).toLocaleDateString(
                                                                "en-GB",
                                                                {
                                                                    day: "2-digit",
                                                                    month: "short",
                                                                    year: "numeric",
                                                                }
                                                            )}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            className="btn btn-ghost btn-sm text-warning hover:bg-warning hover:text-warning-content"
                                                            onClick={() => handleEdit(item)}
                                                        >
                                                            <Edit size={14} />
                                                        </button>

                                                        <button
                                                            className="btn btn-ghost btn-sm text-error hover:bg-error hover:text-black"
                                                            onClick={() => {
                                                                axios.delete(
                                                                    `${import.meta.env.VITE_BASE_URL}/admin/post-reports/${item._id}`,
                                                                    {
                                                                        data: { status: item.status === 1 ? 0 : 1 }, // 👈 sending body correctly
                                                                        headers: {
                                                                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                                                                        },
                                                                    }
                                                                )
                                                                    .then(res => {
                                                                        console.log("Deleted:", res.data);
                                                                        toast.success(res.data.message)
                                                                        getpostReports()

                                                                    })
                                                                    .catch(err => {
                                                                        console.error("Error:", err.response?.data || err.message);
                                                                    });
                                                            }}
                                                        >
                                                            <Delete size={14} />
                                                        </button>

                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Empty state */}
                            {postReports?.docs?.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <h3 className="text-lg font-semibold text-base-content/70">
                                        No postReports found
                                    </h3>
                                    <p className="text-base-content/50 mb-4">
                                        Get started by creating your first spinner
                                    </p>
                                    <button
                                        onClick={() => {
                                            setEditingPostReports(null);
                                            reset({ title: "" });
                                            setModal(true);
                                        }}
                                        className="btn btn-primary"
                                    >
                                        <Plus size={16} />
                                        Create Spinner
                                    </button>
                                </div>
                            )}

                            {/* Pagination */}
                            {postReports?.docs?.length > 0 && (
                                <div className="border-t border-base-300 p-4">
                                    <Pagination data={postReports} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Modal */}
            <Modal show={modal} onClose={() => setModal(false)}>
                <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
                    <div className="text-center mb-10">
                        <div className="bg-gradient-to-r from-primary to-primary w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                            <Edit className="text-white" size={36} />
                        </div>
                        <h2 className="text-4xl font-bold text-gray-800 mb-3">
                            {editingPostReports ? "Edit Spinner" : "Create Spinner"}
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Configure your spinner details
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mb-4">
                            <InputLabel className="block mb-1">Title</InputLabel>
                            <TextBox
                                type="text"
                                placeholder="Enter title"
                                {...register("title", { required: true })}
                                className="w-full border border-gray-300 rounded p-2"
                            />
                            {errors.title && (
                                <span className="text-red-500 text-sm">Title is required</span>
                            )}
                        </div>

                        <PrimaryButton
                            disabled={isSubmitting}
                            type="submit"
                            className="w-full bg-primary"
                        >
                            {isSubmitting
                                ? editingPostReports
                                    ? "Updating..."
                                    : "Creating..."
                                : editingPostReports
                                    ? "Update"
                                    : "Create"}
                        </PrimaryButton>
                    </form>
                </div>
            </Modal>
        </div>
    );
}
