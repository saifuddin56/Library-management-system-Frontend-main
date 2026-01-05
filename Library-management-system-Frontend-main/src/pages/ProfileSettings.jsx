import React, { useContext, useState } from 'react';
import { AuthContext } from "../components/context/Authprovider";
import Swal from 'sweetalert2';
import { FaUser, FaUpload } from 'react-icons/fa';
import axios from 'axios';

const ProfileSettings = () => {
    const { user, updateUserProfile } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(user?.photoURL);

    const convertToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);

        const name = e.target.name.value;
        const imageFile = e.target.image.files[0];

        try {
            let photoData = user?.photoURL;

            if (imageFile) {
                photoData = await convertToBase64(imageFile);
            }
            const response = await axios.put(`https://library-management-system-backend-three.vercel.app/api/users/update-profile`, {
                email: user?.email,
                displayName: name,
                photoURL: photoData
            });

            if (response.data.success) {
                await updateUserProfile(name, user?.photoURL); 

                localStorage.setItem(`profile-img-${user?.email}`, photoData);

                Swal.fire("Success", "Profile updated in local database!", "success");
                setTimeout(() => window.location.reload(), 1500);
            }
        } catch (err) {
            Swal.fire("Error", "Storage limit reached or Server Error", "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 border border-slate-100">
                <form onSubmit={handleUpdate} className="space-y-6">
                    <div className="text-center">
                        <div className="avatar mb-4">
                            <div className="w-24 h-24 rounded-3xl ring-4 ring-primary/10 shadow-lg overflow-hidden">
                                <img src={imagePreview || "https://ui-avatars.com/api/?name=User"} alt="Preview" />
                            </div>
                        </div>
                        <h2 className="text-xl font-black text-slate-800">EDIT PROFILE</h2>
                    </div>

                    <div className="form-control">
                        <label className="label text-xs font-bold text-slate-400">FULL NAME</label>
                        <input name="name" defaultValue={user?.displayName} type="text" className="input input-bordered w-full rounded-2xl bg-slate-50 border-none h-14" required />
                    </div>

                    <div className="form-control">
                        <label className="label text-xs font-bold text-slate-400">PROFILE PHOTO</label>
                        <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50">
                            <FaUpload className="text-slate-300 mb-1" />
                            <span className="text-[10px] font-bold text-slate-400 uppercase">Choose File</span>
                            <input 
                                name="image" 
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={async (e) => {
                                    const base64 = await convertToBase64(e.target.files[0]);
                                    setImagePreview(base64);
                                }}
                            />
                        </label>
                    </div>

                    <button disabled={loading} className="btn btn-primary w-full h-14 rounded-2xl text-white font-black">
                        {loading ? "SAVING..." : "SAVE SETTINGS"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfileSettings;