import { User } from "lucide-react";
import Modal from "../components/Modal";
import axios from "axios";
import { useEffect, useState } from "react";

export default function FollowingList({ setShowModal, showModal, id }) {
    const [following, setFollowing] = useState([]);
    const [loading,setLoading] = useState(false)

    const getfollowing = async () => {
        try {
            setLoading(true)
            const url = `${import.meta.env.VITE_BASE_URL}/admin/followers/${id}`;
            const response = await axios.get(url, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token"),
                },
            });

            const jsonRes = response.data;

            const extractedfollowing = jsonRes.data.map((item) => item.following);

            setFollowing(extractedfollowing);
        } catch (error) {
            console.error("Error fetching following:", error);
        }
        finally{
            setLoading(false)
        }
    };

    useEffect(() => {
        if (id) {
            getfollowing();
        }
    }, [id]);

    console.log("following Response:", following);

    return (
        <Modal show={showModal} onClose={() => setShowModal(false)}>
            <div className="max-w-2xl mx-auto max-h-[800px] bg-white rounded-3xl p-10 shadow-2xl">
                <div className="text-center mb-10">
                    <div className="flex items-center gap-4">
                        <div className="bg-gradient-to-r from-primary to-primary w-20 h-20 rounded-full flex items-center justify-center shadow-lg">
                            <User className="text-white" size={36} />
                        </div>
                        <h2 className="text-4xl font-bold text-gray-800">following</h2>
                    </div>
                </div>

                <div>
                    {
                        loading ?
                         <div className="flex items-center justify-center py-12">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>  :

                        following.length > 0 ? (
                        <ul className="list bg-base-100 max-h-[600px] overflow-y-auto rounded-box shadow-md">
                            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
                                following List
                            </li>
                            {following.map((item, index) => (
                                <li
                                    key={item._id || index}
                                    className="list-row flex items-center gap-3 p-3"
                                >
                                    <img
                                        className="size-10 rounded-full"
                                        src={item?.image || "/default-avatar.png"}
                                        alt={item?.name}
                                    />
                                    <div>
                                        <div className="font-semibold">{item?.name}</div>
                                        <div className="text-xs uppercase font-semibold opacity-60">
                                            {item?.username || "Unknown"}
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-center text-gray-500">No data found</div>
                    )}

                    
                    
                </div>
            </div>
        </Modal>
    );
}
