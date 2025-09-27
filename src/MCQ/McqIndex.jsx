import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useForm, useFieldArray } from "react-hook-form";
import { toast } from "react-toastify";
import { Edit, Plus, Trash } from "lucide-react";

import Pagination from "../components/Pagination";
import InputLabel from "../components/InputLabel";
import TextBox from "../components/TextBox";
import PrimaryButton from "../components/PrimaryButton";
import Modal from "../components/Modal";
import TableHead from "../components/TableHead";
import TableCell from "../components/TableCell";
import Select from "../components/Select";
import InputError from "../components/InputError";

export default function McqIndex() {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        defaultValues: {
            title: "",
            choices: [""],
            answer: "",
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "choices",
    });


    const [mcq, setMcq] = useState({});
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();
    const [modal, setModal] = useState(false);
    const [editMcq, setEditMcq] = useState(null);

    // Fetch all mcq
    const getMcq = async (page = 1) => {
        try {
            setLoading(true);
            const response = await axios.get(
                import.meta.env.VITE_BASE_URL + "/admin/mcq",
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                    },
                    params: { page },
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
    }, []);

    // Handle Create or Update
    const onSubmit = async (data) => {
        try {
            if (editMcq) {
                // Update
                const response = await axios.put(
                    `${import.meta.env.VITE_BASE_URL}/admin/mcq/${editMcq._id}`,
                    data,
                    { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }
                );
                if (response.data.success) {
                    toast.success("MCQ updated successfully");
                } else {
                    toast.error(response.data.message || "Failed to update mcq");
                }
            } else {
                // Create
                const response = await axios.post(
                    `${import.meta.env.VITE_BASE_URL}/admin/mcq`,
                    data,
                    { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }
                );
                if (response.data.success) {
                    toast.success("MCQ created successfully");
                } else {
                    toast.error(response.data.message || "Failed to create mcq");
                }
            }

            getMcq(searchParams.get("page") || 1);
            setModal(false);
            setEditMcq(null);
            reset();
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    // Open modal and prefill form for edit
    const handleEdit = (mcq) => {
        setEditMcq(mcq);
        reset({
            title: mcq.title,
            choices: mcq.choices,
            answer: mcq.answer,
        });
        setModal(true);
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

    return (
        <div className="p-6 space-y-6 bg-base-100 min-h-screen">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">MCQ Management</h1>
                <button
                    onClick={() => {
                        setEditMcq(null);
                        reset({
                            title: "",
                            choices: [""],
                            answer: "",
                        }, { keepDefaultValues: true });
                        setModal(true);
                    }}
                    className="btn btn-primary flex items-center gap-2"
                >
                    <Plus size={16} /> Create MCQ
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
                        <div className="overflow-x-auto">
                            <table className="table table-zebra w-full">
                                <thead className="bg-primary text-primary-content">
                                    <tr>
                                        <TableHead className="text-white">Title</TableHead>
                                        <TableHead className="text-white">Answer</TableHead>
                                        <TableHead className="text-white">Created At</TableHead>
                                        <TableHead className="text-white">Actions</TableHead>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mcq?.docs?.length > 0 ? (
                                        mcq.docs.map((item) => (
                                            <tr key={item._id}>
                                                <TableCell>{item.title}</TableCell>
                                                <TableCell>{item.answer}</TableCell>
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
            <Modal show={modal} onClose={() => setModal(false)}>
                <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold mb-3">
                            {editMcq ? "Edit mcq" : "Create mcq"}
                        </h2>
                        <p className="text-gray-600 text-lg">Configure your mcq details</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        {/* Title */}
                        <div className="mb-3">
                            <InputLabel>Title</InputLabel>
                            <TextBox
                                className="w-full"
                                type="text"
                                {...register("title", { required: "Title is required" })}
                            />
                            <InputError message={errors.title?.message} className="mt-2" />
                        </div>

                        {/* Dynamic Choices */}
                        <div className="mb-3">
                            <InputLabel>Choices</InputLabel>
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex items-center gap-2 mb-2">
                                    <TextBox
                                        className="w-full"
                                        placeholder={`Choice ${index + 1}`}
                                        {...register(`choices.${index}`, {
                                            required: "Choice is required",
                                        })}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => remove(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}

                            <button
                                type="button"
                                onClick={() => { append("")}} // 👈 empty string append karega
                                className="text-blue-500 hover:text-blue-700 mt-2"
                            >
                                + Add Choice
                            </button>

                            <InputError message={errors.choices?.message} className="mt-2" />
                        </div>


                        {/* Answer Select (from choices) */}
                        <div className="mb-3">
                            <InputLabel>Correct Answer</InputLabel>
                            <Select
                                className="w-full"
                                {...register("answer", { required: "Answer is required" })}
                            >
                                <option value="">Select correct answer</option>
                                {fields.map((field, index) => (
                                    <option key={field.id} value={field.answer}>
                                        {field.answer || `Choice ${index + 1}`}
                                    </option>
                                ))}
                            </Select>
                            <InputError message={errors.answer?.message} className="mt-2" />
                        </div>

                        {/* Submit */}
                        <button className="btn btn-primary w-full" type="submit">
                            {editMcq ? "Update" : "Create"}
                        </button>
                    </form>
                </div>
            </Modal>
        </div>
    );
}
