import {  useState } from "react";
import axios from "axios";
import { X, Pencil } from "lucide-react";
import { toast } from "react-toastify";

export default function ImageGallery({images,setImages,getViewEvent}) {
    



    // ✅ DELETE single image
    const handleDeleteLocal = async (docId, imgUrl) => {
        try {
            await axios.delete(
                `${import.meta.env.VITE_BASE_URL}/admin/images/${docId}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    },
                    data: { filename: imgUrl } // ✅ JSON instead of FormData
                }
            );

            // Update UI locally
            setImages((prev) =>
                prev
                    .map((doc) =>
                        doc._id === docId
                            ? { ...doc, image: doc.image.filter((url) => url !== imgUrl) }
                            : doc
                    )
                    .filter((doc) => doc.image.length > 0)
            );
        } catch (err) {
            console.error(err);
            alert("Failed to delete image");
        }
    };

    // ✅ REPLACE image at specific index
    const handleReplace = async (e, docId, index) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);
        formData.append("index", index); // send index to backend

        try {
            const res = await axios.put(
                `${import.meta.env.VITE_BASE_URL}/admin/images/${docId}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            // Update UI with replaced image
            setImages((prev) =>
                prev.map((doc) =>
                    doc._id === docId ? { ...doc, image: res.data.data.image } : doc
                )
            );
            toast.success('image update is sucessfully')
            getViewEvent()
        } catch (err) {
            console.error(err);
        toast.err("Failed to replace image");
        }
    };
    return (
        <div className="w-full mt-2 p-6 bg-white rounded-2xl ">
            <h2 className="text-xl font-semibold mb-4">Manage Images</h2>

            {images.length === 0 ? (
                <p className="text-gray-500">No images found.</p>
            ) : (
                <div className="space-y-6">
                    {images?.map((doc) => (
                        <div key={doc._id}>
                           
                            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 md:grid-cols-10 gap-2">
                                {doc.image.map((imgUrl, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={imgUrl}
                                            alt={`img-${index}`}
                                            className="w-28 h-28 object-cover rounded-lg shadow-md"
                                        />

                                        {/* Edit button */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                document.getElementById(`edit-file-${doc._id}-${index}`).click()
                                            }
                                            className="absolute cursor-pointer top-1 left-1 bg-yellow-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                                        >
                                            <Pencil size={14} />
                                        </button>

                                        {/* Delete button */}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDeleteLocal(doc._id, imgUrl)
                                            }
                                            className="absolute cursor-pointer top-1 left-20 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                                        >
                                            <X size={14} />
                                        </button>

                                        {/* Hidden input for replace */}
                                        <input
                                            type="file"
                                            id={`edit-file-${doc._id}-${index}`}
                                            className="hidden"
                                            onChange={(e) => handleReplace(e, doc._id, index)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
