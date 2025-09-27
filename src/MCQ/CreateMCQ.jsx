import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import Select from "../components/Select";
import InputError from "../components/InputError";
import InputLabel from "../components/InputLabel";
import TextBox from "../components/TextBox";

export default function CreateMCQ({  onUpdate, editMcq, setShowModal, setEditMcq, searchParams }) {
    const choiceLabel = ["Easy", "Medium", "Difficult"];

    // Initialize form
    const {
        register,
        handleSubmit,
        control,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            title: editMcq?.title || "",
            choices: editMcq?.choices || [""],
            answer: editMcq?.answer || "",
            difficulty: editMcq?.difficulty || "Easy",
        },
    });

    // Field array for dynamic choices
    const { fields, append, remove } = useFieldArray({
        control,
        name: "choices",
    });

    const watchChoices = watch("choices");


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
                    onUpdate();
                    setShowModal(false)
                    
                }


                else toast.error( "Failed to update MCQ");
            } else {
                // Create
                const response = await axios.post(
                    `${import.meta.env.VITE_BASE_URL}/admin/mcq`,
                    data,
                    { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }
                );
                if (response.data.success) toast.success("MCQ created successfully");
                else toast.error(response.data.message || "Failed to create MCQ");
            }

            getMcq(searchParams.get("page") || 1);
            setModal(false);
            setEditMcq(null);
            reset();
        } catch (error) {
            console.error(error);
          
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {/* Title */}
            <div className="mb-3">
                <InputLabel>Title</InputLabel>
                <TextBox
                    className="w-full"
                    type="text"
                    placeholder="Enter MCQ title"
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
                            {...register(`choices.${index}`, { required: "Choice is required" })}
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
                    onClick={() => append("")}
                    className="text-blue-500 hover:text-blue-700 mt-2"
                >
                    + Add Choice
                </button>

                <InputError message={errors.choices?.message} className="mt-2" />
            </div>

            {/* Answer Select */}
            <div className="mb-3">
                <InputLabel>Correct Answer</InputLabel>
                <Select
                    className="w-full"
                    {...register("answer", { required: "Answer is required" })}
                >
                    <option value="">Select correct answer</option>
                    {watchChoices.map((choice, index) => (
                        <option key={index} value={choice}>
                            {choice || `Choice ${index + 1}`}
                        </option>
                    ))}
                </Select>
                <InputError message={errors.answer?.message} className="mt-2" />
            </div>

            {/* Difficulty */}
            <div className="mb-3">
                <InputLabel>Difficulty</InputLabel>
                <Select className="w-full" {...register("difficulty")}>
                    {choiceLabel.map((item, index) => (
                        <option key={index} value={item}>
                            {item}
                        </option>
                    ))}
                </Select>
            </div>

            {/* Submit */}
            <button
                className="btn btn-primary w-full"
                type="submit"
                disabled={isSubmitting}
            >
                {editMcq ? "Update" : "Create"}
            </button>
        </form>
    );
}
