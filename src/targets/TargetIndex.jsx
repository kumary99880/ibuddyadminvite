import axios from "axios";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Edit, Plus, Trash } from 'lucide-react';

import Pagination from "../components/Pagination";
import InputLabel from "../components/InputLabel";
import TextBox from "../components/TextBox";
import PrimaryButton from "../components/PrimaryButton";
import Modal from "../components/Modal";
import TableHead from "../components/TableHead";
import TableCell from "../components/TableCell";
import Select from "../components/Select";
import InputError from "../components/InputError";

export default function TargetIndex() {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

    const [targets, setTargets] = useState({});
    const [loading, setLoading] = useState(false);
    const [searchParams] = useSearchParams();

    const [modal, setModal] = useState(false);
    const [edittargets, setEdittargets] = useState(null);

    // Fetch all targets
    const getTargets = async (page = 1) => {
        try {
            setLoading(true);
            const response = await axios.get(import.meta.env.VITE_BASE_URL + '/admin/targets', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                },
                params: { page }
            });
            if (response.data.success) {
                setTargets(response.data.data);
            } else {
                toast.error(response.data.message || "Failed to fetch targets");
            }
        } catch (error) {
            toast.error('Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTargets(searchParams.get("page") || 1);
    }, []);

    // Handle Create or Update
    const onSubmit = async (data) => {
        try {
            if (edittargets) {
                // Update
                const response = await axios.put(
                    `${import.meta.env.VITE_BASE_URL}/admin/targets/${edittargets._id}`,
                    data,
                    { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } }
                );
                if (response.data.success) {
                    toast.success("Target updated successfully");
                } else {
                    toast.error(response.data.message || "Failed to update target");
                }
            } else {
                // Create
                const response = await axios.post(
                    `${import.meta.env.VITE_BASE_URL}/admin/targets`,
                    data,
                    { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } }
                );
                if (response.data.success) {
                    toast.success("Target created successfully");
                } else {
                    toast.error(response.data.message || "Failed to create target");
                }
            }

            getTargets(searchParams.get("page") || 1);
            setModal(false);
            setEdittargets(null);
            reset();
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        }
    };

    // Open modal and prefill form for edit
    const handleEdit = (target) => {
        setEdittargets(target);
        reset({ title: target.title, type: target.type, target: target.target, icoins: target.icoins, is_brand_ambassador: target.is_brand_ambassador });
        setModal(true);
    };

    // Delete target
    const deleteTarget = async (id) => {
        if (!window.confirm("Are you sure you want to delete this target?")) return;
        try {
            const res = await axios.delete(`${import.meta.env.VITE_BASE_URL}/admin/targets/${id}`, {
                headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
            });
            if (res.data.success) {
                toast.success("Target deleted successfully");
                getTargets();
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
                <h1 className="text-3xl font-bold">Target Management</h1>
                <button
                    onClick={() => { setEdittargets(null); reset(); setModal(true); }}
                    className="btn btn-primary flex items-center gap-2"
                >
                    <Plus size={16} /> Create Target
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
                                        <TableHead className='text-white'>Title</TableHead>
                                        <TableHead className='text-white'>Type</TableHead>
                                        <TableHead className='text-white'>Target</TableHead>
                                        <TableHead className='text-white'>iCoins</TableHead>
                                        <TableHead className='text-white'>Created At</TableHead>
                                        <TableHead className='text-white'>Actions</TableHead>
                                    </tr>
                                </thead>
                                <tbody>
                                    {targets?.docs?.length > 0 ? (
                                        targets?.docs?.map((target) => (
                                            <tr key={target._id}>
                                                <TableCell>{target.title}</TableCell>
                                                <TableCell>{target.type}</TableCell>
                                                <TableCell>{target.target}</TableCell>
                                                <TableCell>{target.icoins}</TableCell>
                                                <TableCell>{target.createdAt}</TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2">
                                                        <button
                                                        title="Edit"
                                                            onClick={() => handleEdit(target)}
                                                            className="px-3 py-2 rounded text-warning cursor-pointer hover:bg-warning hover:text-warning-content"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>

                                                        <button
                                                        title="Delete"
                                                            onClick={() => deleteTarget(target._id)}
                                                            className="px-3 py-2   rounded text-error cursor-pointer  hover:bg-error hover:text-error-content"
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
                                                No targets found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* Pagination */}
                    {targets?.docs?.length > 0 && (
                        <div className="border-t border-base-300 p-4">
                            <Pagination data={targets} />
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            <Modal show={modal} onClose={() => setModal(false)}>
                <div className="max-w-2xl mx-auto bg-white rounded-3xl p-10 shadow-2xl">
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold mb-3">
                            {edittargets ? "Edit Target" : "Create Target"}
                        </h2>
                        <p className="text-gray-600 text-lg">Configure your target details</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='mb-3'>
                            <InputLabel>Title</InputLabel>
                            <TextBox
                                className={'w-full'}
                                type="text"
                                {...register('title', { required: 'Title is required' })}
                            />
                            <InputError message={errors.title?.message} className="mt-2" />
                        </div>

                        <div className='mb-3'>
                            <InputLabel>Type</InputLabel>
                            <Select
                                className={'w-full'}
                                {...register('type', { required: 'Type is required' })}
                            >
                                <option value=""> Select </option>
                                <option value="voting">Voting</option>
                                <option value="video_upload">Video Upload</option>
                                <option value="followers">Followers</option>
                                <option value="quiz">Quiz</option>
                            </Select>
                            <InputError message={errors.type?.message} className="mt-2" />
                        </div>

                        <div className='mb-3'>
                            <InputLabel>Target</InputLabel>
                            <TextBox
                                className={'w-full'}
                                type="number"
                                {...register('target', { required: 'Target is required' })}
                            />
                            <InputError message={errors.target?.message} className="mt-2" />
                        </div>

                        <div className='mb-5'>
                            <InputLabel>iCoins</InputLabel>
                            <TextBox
                                className={'w-full'}
                                type="number"
                                {...register('icoins', { required: 'iCoins is required' })}
                            />
                            <InputError message={errors.icoins?.message} className="mt-2" />
                        </div>

                        <div className='mb-5'>
                            <InputLabel>Is Brand Ambassador</InputLabel>
                            <Select
                                className={'w-full'}
                                {...register('is_brand_ambassador', { required: 'Is Brand Ambassador is required' })}
                            >
                                <option value=""> Select </option>
                                <option value="1">Yes</option>
                                <option value="0">No</option>
                            </Select>
                            <InputError message={errors.is_brand_ambassador?.message} className="mt-2" />
                        </div>

                        <button className='btn btn-primary w-full' type='submit'>
                            {edittargets ? 'Update' : 'Create'}
                        </button>
                    </form>
                </div>
            </Modal>

        </div>
    );
}
