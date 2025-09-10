import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { X } from "lucide-react";
import { toast } from "react-toastify";

export default function ImageVariantUpload({ variantId,getViewEvent }) {
    const [preview, setPreview] = useState([]);
    const [files, setFiles] = useState([]);

    const { register, handleSubmit, setValue } = useForm({
        defaultValues: {
            event: variantId,
            image: []
        }
    });

    // Sync files with react-hook-form
    useEffect(() => {
        setValue("image", files);
    }, [files, setValue]);

    const handleFileChange = (e) => {
        const selected = Array.from(e.target.files);
        setFiles((prev) => [...prev, ...selected]);

        const previews = selected.map((file) => URL.createObjectURL(file));
        setPreview((prev) => [...prev, ...previews]);
    };

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("event", variantId);
        data.image.forEach((file) => formData.append("image", file));

        try {
            const res = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/admin/images`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );
            toast.success("Upload successful!");
           setPreview([]);

            getViewEvent();
            console.log(res.data);
        } catch (err) {
            console.error(err);
            toast.err("Upload failed");
        }
    };

    // Remove image locally only
    const handleDelete = (index) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
        setPreview((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="w-full mt-2 p-6 bg-white rounded-2xl ">
            <h2 className="text-xl font-semibold mb-4">Upload Events Images</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
                {/* Hidden field for variantId */}


                <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="mb-4 block w-full text-sm text-gray-500 
                   file:mr-4 file:py-2 file:px-4
                   file:rounded-full file:border-0
                   file:text-sm file:font-semibold
                   file:bg-blue-50 file:text-blue-700
                   hover:file:bg-blue-100"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-2 mb-4">
                    {preview.map((src, i) => (
                        <div key={i} className="relative ">
                            <img
                                src={src}
                                alt={`preview-${i}`}
                                className="w-24 h-24 object-cover rounded-lg"
                            />

                            {/* Delete button */}
                            <button
                                type="button"
                                onClick={() => handleDelete(i)}
                                className="absolute -top-1 right-2 bg-red-600 text-white p-1 rounded-full shadow-md"
                            >
                                <X size={14} />
                            </button>
                        </div>

                    ))}
                </div>

                <button
                    type="submit"
                    className=" py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Upload
                </button>
            </form>
        </div>
    );
}
