import { User } from "lucide-react";
import Modal from "../components/Modal";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function FollowersList({ setShowModal, showModal, id }) {
    const [followers, setFollowers] = useState([]);
    const [followersCount, setFollowersCount] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    const getFollowers = async () => {
        try {
            setLoading(true);
            const url = `${import.meta.env.VITE_BASE_URL}/admin/followers/${id}`;
            const response = await axios.get(url, {
                headers: {
                    Authorization: "Bearer " + localStorage.getItem("token"),
                },
            });

            const jsonRes = response.data;
            setFollowersCount(jsonRes.followersCount)
            const extractedFollowers = jsonRes.followers.map((item) => item.follower);
            console.log("extractedFollowers",extractedFollowers)

            setFollowers(extractedFollowers);
        } catch (error) {
            console.error("Error fetching followers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            getFollowers();
        }
    }, [id]);

    console.log("Followers Response:", followers);

    return (
        <Modal show={showModal} onClose={() => setShowModal(false)}>
            <div className="max-w-2xl mx-auto max-h-[800px] bg-white rounded-3xl p-10 shadow-2xl">
                <div className="flex items-center justify-between gap-4 pb-2 border-b-2 border-gray-200">
                        
                        <h2 className="text-4xl font-bold text-primary">Followers</h2>

                        <h2 className="text-4xl font-bold text-primary">{followersCount}</h2>
                    </div>

                <div>
                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <span className="loading loading-spinner loading-lg text-primary"></span>
                        </div>
                    ) : followers.length > 0 ? (
                        <ul className="list bg-base-100 max-h-[600px] overflow-y-auto mt-2 rounded-box">
                            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
                                Followers List
                            </li>
                            {followers.map((item, index) => (
                                <li
                                    key={item._id || index}
                                    onClick={()=>
                                    {
                                        navigate(`/users/${item._id}`)
                                        setShowModal(false)
                                    }
                                    }
                                    className="list-row flex cursor-pointer items-center gap-3 p-3"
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
