import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaBookOpen } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 mt-20">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                
                {/* Brand Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-white">
                        <FaBookOpen className="text-3xl text-primary" />
                        <span className="text-2xl font-bold tracking-tighter">LMS PRO</span>
                    </div>
                    <p className="text-sm leading-relaxed">
                        Empowering minds through unlimited access to knowledge. Our library system provides seamless borrowing and digital learning resources for everyone.
                    </p>
                    <div className="flex gap-4 text-xl mt-4">
                        <a href="#" className="hover:text-primary transition-colors"><FaFacebook /></a>
                        <a href="#" className="hover:text-primary transition-colors"><FaTwitter /></a>
                        <a href="#" className="hover:text-primary transition-colors"><FaInstagram /></a>
                        <a href="#" className="hover:text-primary transition-colors"><FaLinkedin /></a>
                    </div>
                </div>

                {/* Services Section */}
                <div>
                    <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Services</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">Book Borrowing</a></li>
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">Digital Library</a></li>
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">E-Learning</a></li>
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">Research Assistance</a></li>
                    </ul>
                </div>

                {/* Quick Links Section */}
                <div>
                    <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Library</h3>
                    <ul className="space-y-4 text-sm">
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">About Us</a></li>
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">Our Contact</a></li>
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">Branch Location</a></li>
                        <li><a className="hover:text-primary hover:underline transition-all cursor-pointer">Membership Plans</a></li>
                    </ul>
                </div>

                {/* Newsletter/Contact Section */}
                <div>
                    <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h3>
                    <div className="text-sm space-y-2">
                        <p>123 Library Avenue, Knowledge Park</p>
                        <p>Email: support@lmspro.com</p>
                        <p>Phone: +880 1234 567890</p>
                    </div>
                    <div className="mt-6">
                        <h4 className="text-xs font-bold text-white mb-3">SUBSCRIBE TO UPDATES</h4>
                        <div className="flex">
                            <input 
                                type="text" 
                                placeholder="Email" 
                                className="bg-slate-800 border-none input input-sm rounded-r-none w-full focus:ring-1 focus:ring-primary text-white" 
                            />
                            <button className="btn btn-primary btn-sm rounded-l-none">Go</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest">
                    <p>© 2024 LMS PRO Management System. All Rights Reserved.</p>
                    <div className="flex gap-6">
                        <a className="hover:text-white cursor-pointer">Terms</a>
                        <a className="hover:text-white cursor-pointer">Privacy</a>
                        <a className="hover:text-white cursor-pointer">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;