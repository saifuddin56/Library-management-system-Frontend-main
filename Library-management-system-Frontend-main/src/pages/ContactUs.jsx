import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';
import Swal from 'sweetalert2';

const ContactUs = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        Swal.fire({
            title: "Message Sent!",
            text: "We will get back to you within 24 hours.",
            icon: "success",
            confirmButtonColor: "#3b82f6"
        });
        e.target.reset();
    };

    return (
        <div className="min-h-screen bg-slate-50 py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter">GET IN <span className="text-primary italic">TOUCH</span></h1>
                    <p className="text-slate-500 mt-4 font-medium">Any questions or remarks? Just write us a message!</p>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row p-4 lg:p-6 min-h-[600px]">
                    
                    {/* Contact Info Sidebar */}
                    <div className="lg:w-2/5 bg-slate-900 rounded-[2rem] p-10 text-white flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mb-32"></div>
                        
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
                            <p className="text-slate-400 text-sm mb-12">Fill up the form and our team will reply to you within 24 hours.</p>
                            
                            <div className="space-y-8">
                                <div className="flex items-center gap-6">
                                    <FaPhoneAlt className="text-primary text-xl" />
                                    <span className="font-medium">+880 1234 567 890</span>
                                </div>
                                <div className="flex items-center gap-6">
                                    <FaEnvelope className="text-primary text-xl" />
                                    <span className="font-medium">support@lmspro.com</span>
                                </div>
                                <div className="flex items-center gap-6">
                                    <FaMapMarkerAlt className="text-primary text-xl" />
                                    <span className="font-medium">102 Street, Knowledge Park, Dhaka</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-6 mt-12 relative z-10">
                            {[FaFacebook, FaTwitter, FaLinkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300">
                                    <Icon className="text-xl" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:w-3/5 p-8 lg:p-14 bg-white">
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="form-control">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">First Name</label>
                                <input type="text" placeholder="John" className="input input-bordered w-full bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" required />
                            </div>
                            <div className="form-control">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Last Name</label>
                                <input type="text" placeholder="Doe" className="input input-bordered w-full bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" required />
                            </div>
                            <div className="form-control md:col-span-2">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Email Address</label>
                                <input type="email" placeholder="example@gmail.com" className="input input-bordered w-full bg-slate-50 border-none focus:ring-2 focus:ring-primary h-14 rounded-xl" required />
                            </div>
                            <div className="form-control md:col-span-2">
                                <label className="label text-xs font-bold uppercase text-slate-400 tracking-widest">Message</label>
                                <textarea placeholder="Write your message here..." className="textarea textarea-bordered w-full bg-slate-50 border-none focus:ring-2 focus:ring-primary h-32 rounded-xl py-4" required></textarea>
                            </div>
                            <div className="md:col-span-2 text-right">
                                <button className="btn btn-primary px-12 h-14 rounded-xl text-white font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;