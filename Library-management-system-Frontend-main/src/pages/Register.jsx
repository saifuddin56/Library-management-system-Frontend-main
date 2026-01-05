import React, { useContext } from 'react';
import { AuthContext } from "../components/context/Authprovider";
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FcGoogle } from "react-icons/fc";
import { FaUser, FaEnvelope, FaLock, FaImage, FaPhoneAlt, FaCheckCircle } from "react-icons/fa";

const Register = () => {
    const { createUser, googleLogin, updateUserProfile } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const photo = form.photo.value;

        if (password.length < 6) {
            return Swal.fire("Validation Error", "Password must be at least 6 characters", "warning");
        }

        createUser(email, password)
            .then(result => {
                // Profile Update logic
                updateUserProfile(name, photo)
                    .then(() => {
                        Swal.fire({
                            title: "Welcome to LMS PRO!",
                            text: "Your account has been created successfully.",
                            icon: "success",
                            confirmButtonColor: "#3b82f6"
                        });
                        navigate('/');
                    })
            })
            .catch(error => {
                Swal.fire("Registration Failed", error.message, "error");
            });
    };

    const handleGoogleLogin = () => {
        googleLogin()
            .then(() => {
                Swal.fire("Success!", "Registered with Google", "success");
                navigate('/');
            })
            .catch(err => Swal.fire("Error", err.message, "error"));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 py-12">
            <div className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-100">
                
                {/* Left Side: Professional Branding & Perks */}
                <div className="lg:w-2/5 bg-slate-900 p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
                    {/* Decorative Circle */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-10">
                            <div className="bg-primary p-2 rounded-lg">
                                <FaCheckCircle className="text-2xl text-white" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter italic">LMS PRO</span>
                        </div>
                        
                        <h2 className="text-4xl font-bold leading-tight mb-8">
                            Join our <br />
                            <span className="text-primary italic font-black">Global Community</span> <br />
                            of Readers.
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <FaCheckCircle className="mt-1 text-primary" />
                                <div>
                                    <h4 className="font-bold">Instant Borrowing</h4>
                                    <p className="text-xs text-slate-400">Access thousands of books with a single click.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <FaCheckCircle className="mt-1 text-primary" />
                                <div>
                                    <h4 className="font-bold">Personal Dashboard</h4>
                                    <p className="text-xs text-slate-400">Track your reading history and due dates easily.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <FaCheckCircle className="mt-1 text-primary" />
                                <div>
                                    <h4 className="font-bold">24/7 Digital Library</h4>
                                    <p className="text-xs text-slate-400">Read e-books and articles anytime, anywhere.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 mt-12 pt-8 border-t border-white/10">
                        <p className="text-sm font-medium text-slate-400">Already a member of our family?</p>
                        <Link to="/login" className="btn btn-outline btn-primary btn-sm rounded-xl mt-3 px-8">Sign In Instead</Link>
                    </div>
                </div>

                {/* Right Side: Detailed Registration Form */}
                <div className="lg:w-3/5 p-8 md:p-14 bg-white">
                    <div className="mb-8">
                        <h1 className="text-3xl font-black text-slate-800 mb-2">Create Account</h1>
                        <p className="text-slate-400 font-medium">Please fill in your details to get started.</p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="form-control">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Full Name</label>
                                <div className="relative">
                                    <FaUser className="absolute left-4 top-4 text-slate-300" />
                                    <input name="name" type="text" placeholder="John Doe" className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" required />
                                </div>
                            </div>
                            <div className="form-control">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Phone Number</label>
                                <div className="relative">
                                    <FaPhoneAlt className="absolute left-4 top-4 text-slate-300" />
                                    <input name="phone" type="text" placeholder="+880" className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" />
                                </div>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Email Address</label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-4 text-slate-300" />
                                <input name="email" type="email" placeholder="name@example.com" className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" required />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Profile Photo URL</label>
                            <div className="relative">
                                <FaImage className="absolute left-4 top-4 text-slate-300" />
                                <input name="photo" type="text" placeholder="https://image-link.com" className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" />
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Password</label>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-4 text-slate-300" />
                                <input name="password" type="password" placeholder="Min 6 characters" className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" required />
                            </div>
                        </div>

                        <button className="btn btn-primary w-full h-14 rounded-xl text-white font-bold text-lg shadow-xl shadow-primary/20 hover:scale-[1.01] transition-all">
                            Register Now
                        </button>
                    </form>

                    <div className="divider text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] my-8">OR SIGNUP WITH</div>

                    <button 
                        onClick={handleGoogleLogin} 
                        className="btn btn-outline border-slate-200 hover:bg-slate-50 hover:text-slate-900 w-full h-14 rounded-xl gap-3 text-slate-600 font-bold"
                    >
                        <FcGoogle className="text-2xl" /> Continue with Google
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Register;