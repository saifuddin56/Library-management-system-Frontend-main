import React, { useContext } from 'react';
import { AuthContext } from "../components/context/Authprovider";
import { useNavigate, useLocation, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FcGoogle } from "react-icons/fc";
import { FaEnvelope, FaLock, FaBookReader } from "react-icons/fa";

const Login = () => {
    const { loginUser, googleLogin } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/";

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        loginUser(email, password)
            .then(() => {
                Swal.fire({
                    title: "Welcome Back!",
                    text: "Logged in successfully",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
                navigate(from, { replace: true });
            })
            .catch(() => {
                Swal.fire("Error", "Invalid Email or Password", "error");
            });
    };

    const handleGoogleLogin = () => {
        googleLogin()
            .then(() => {
                Swal.fire("Success!", "Logged in with Google", "success");
                navigate(from, { replace: true });
            })
            .catch(err => Swal.fire("Error", err.message, "error"));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
            <div className="max-w-5xl w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">
                
                {/* Left Side: Branding & Info (Hidden on Mobile) */}
                <div className="hidden md:flex md:w-1/2 bg-slate-900 p-12 text-white flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-12">
                            <FaBookReader className="text-3xl text-primary" />
                            <span className="text-2xl font-black italic tracking-tighter">LMS PRO</span>
                        </div>
                        <h2 className="text-4xl font-bold leading-tight mb-6">
                            Start your <br />
                            <span className="text-primary italic font-black">Knowledge</span> <br />
                            journey here.
                        </h2>
                        <p className="text-slate-400 max-w-sm leading-relaxed">
                            Join over 5,000+ members and access thousands of resources across multiple categories.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-4 bg-slate-800/50 p-4 rounded-2xl border border-white/10">
                        <div className="avatar-group -space-x-4">
                            <div className="avatar placeholder border-slate-900">
                                <div className="bg-slate-700 text-neutral-content rounded-full w-8">
                                    <span>+</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs font-medium text-slate-300">Over 12k books borrowed this month</p>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
                    <div className="mb-10">
                        <h1 className="text-3xl font-black text-slate-800 mb-2">Login</h1>
                        <p className="text-slate-400 font-medium">Please enter your credentials</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="form-control">
                            <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Email Address</label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-4 text-slate-300" />
                                <input 
                                    name="email" 
                                    type="email" 
                                    placeholder="your@email.com" 
                                    className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14" 
                                    required 
                                />
                            </div>
                        </div>

                        <div className="form-control">
                            <div className="flex justify-between items-center mb-1">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Password</label>
                                <a href="#" className="text-xs font-bold text-primary hover:text-blue-600 transition-colors">Forgot Password?</a>
                            </div>
                            <div className="relative">
                                <FaLock className="absolute left-4 top-4 text-slate-300" />
                                <input 
                                    name="password" 
                                    type="password" 
                                    placeholder="••••••••" 
                                    className="input input-bordered w-full pl-12 bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14" 
                                    required 
                                />
                            </div>
                        </div>

                        <button className="btn btn-primary w-full h-14 rounded-xl text-white font-bold text-lg shadow-xl shadow-primary/30 hover:scale-[1.02] transition-all">
                            Sign In
                        </button>
                    </form>

                    <div className="divider text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] my-8">OR CONTINUE WITH</div>

                    <button 
                        onClick={handleGoogleLogin} 
                        className="btn btn-outline border-slate-200 hover:bg-slate-50 hover:text-slate-900 w-full h-14 rounded-xl gap-3 text-slate-600 font-bold"
                    >
                        <FcGoogle className="text-2xl" /> Login with Google
                    </button>

                    <p className="text-center mt-10 text-sm font-medium text-slate-500">
                        New member? <Link to="/register" className="text-primary font-black hover:underline underline-offset-4 ml-1">Create Account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;