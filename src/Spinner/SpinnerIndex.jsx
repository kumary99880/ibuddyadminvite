import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { Eye, Edit, Plus, Calendar } from "lucide-react";
import Pagination from "../components/Pagination";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import InputLabel from "../components/InputLabel";
import TextBox from "../components/TextBox";
import PrimaryButton from "../components/PrimaryButton";
import Modal from "../components/Modal";

export default function SpinnerIndex() {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const [spinners, setSpinners] = useState({});
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();


    const [modal, setModal] = useState(false);
    const [editingSpinner, setEditingSpinner] = useState(null);




    const onSubmit = async (data) => {
        try {
            if (editingSpinner) {

                const response = await axios.put(
                    `${import.meta.env.VITE_BASE_URL}/admin/spinners/${editingSpinner._id}`,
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
                    import.meta.env.VITE_BASE_URL + "/admin/spinners",
                    { title: data.title },
                    {
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: "Bearer " + localStorage.getItem("token"),
                        },
                    }
                );

                if (response.data.success) {
                    toast.success("Spinner created successfully");
                } else {
                    toast.error("Failed to create Spinner");
                }
            }

            getSpinners(searchParams.get("page") || 1);
            setModal(false);
            setEditingSpinner(null);
            reset(); // clear form
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };


    const getSpinners = async (page) => {
        try {
            setLoading(true);
            const response = await axios.get(
                import.meta.env.VITE_BASE_URL + "/admin/spinners?page=" + page,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                }
            );
            setSpinners(response.data.data);
        } catch (error) {
            console.error("Error fetching spinners:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getSpinners(searchParams.get("page") || 1);
    }, [searchParams]);


    const handleEdit = (spinner) => {
        setEditingSpinner(spinner);
        reset({ title: spinner.title });
        setModal(true);
    };

    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
                        Spinners Management
                    </h1>
                    <p className="text-base-content/70 mt-1">
                        Manage and monitor all spinners
                    </p>
                </div>
                <button
                    onClick={() => {
                        setEditingSpinner(null);
                        reset({ title: "" });
                        setModal(true);

                    }}
                    className="btn btn-primary"
                >
                    <Plus size={16} />
                    Create Spinner
                </button>
            </div>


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
                                            <th className="font-semibold">Status</th>
                                            <th className="font-semibold">Created At</th>
                                            <th className="font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {spinners?.docs?.map((item) => (
                                            <tr key={item._id} className="hover">

                                                <td>
                                                    <div className="font-bold text-md">{item.title}</div>
                                                </td>

                                                <td>
                                                    <div
                                                        className={`badge ${item.status === 1
                                                            ? "badge-success"
                                                            : item.status === 0
                                                                ? "badge-error"
                                                                : "badge-warning"
                                                            }`}
                                                    >
                                                        {item.status === 1 ? "True" : "False"}
                                                    </div>
                                                </td>


                                                <td>
                                                    <div className="flex items-center gap-2">
                                                        <Calendar size={12} className="text-gray-500" />
                                                        <span className="text-sm">
                                                            {new Date(item.createdAt).toLocaleDateString("en-GB", {
                                                                day: "2-digit",
                                                                month: "short",
                                                                year: "numeric",
                                                            })}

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
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>


                            {spinners?.docs?.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <h3 className="text-lg font-semibold text-base-content/70">
                                        No spinners found
                                    </h3>
                                    <p className="text-base-content/50 mb-4">
                                        Get started by creating your first spinner
                                    </p>
                                    <button
                                        onClick={() => {
                                            setEditingSpinner(null);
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


                            {spinners?.docs?.length > 0 && (
                                <div className="border-t border-base-300 p-4">
                                    <Pagination data={spinners} />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>



            {modal && (
                <div
                    className="fixed inset-0 bg-red-500 bg-opacity-50 flex items-center justify-center z-50"
                    onClick={() => setModal(false)}
                >
                    <div
                        className="bg-white rounded  shadow-lg w-full max-w-md p-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex justify-center">
                                <h1 className="font-bold text-lg mb-4">
                                    {editingSpinner ? "Update Spinner" : "Create Spinner"}
                                </h1>
                            </div>

                            {/* Title Field */}
                            <div className="mb-4">
                                <InputLabel className="block mb-1">Title</InputLabel>
                                <TextBox
                                    type="text"
                                    placeholder="Enter title"
                                    defaultValue={editingSpinner ? editingSpinner.title : ""}
                                    {...register("title", { required: true })}
                                    className="w-full border border-gray-300 rounded p-2"
                                />
                                {errors.title && (
                                    <span className="text-red-500 text-sm">Title is required</span>
                                )}
                            </div>

                            {/* Submit Button */}
                            <PrimaryButton disabled={isSubmitting} type="submit" className="w-full">
                                {isSubmitting
                                    ? editingSpinner
                                        ? "Updating..."
                                        : "Creating..."
                                    : editingSpinner
                                        ? "Update"
                                        : "Create"}
                            </PrimaryButton>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
