import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from "../components/context/Authprovider"; 
import { FaBookReader, FaThLarge, FaSignOutAlt, FaUserEdit, FaBook } from 'react-icons/fa';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const storedData = JSON.parse(localStorage.getItem('user-metadata'));
const userPhoto = storedData?.photoURL || user?.photoURL;

    const linkStyle = ({ isActive }) => 
        `hover:text-primary transition-all duration-300 font-bold px-1 py-1 ${
            isActive ? 'text-primary border-b-2 border-primary' : 'text-slate-600'
        }`;

    const navLinks = (
        <>
            <li><NavLink to="/" className={linkStyle}>Home</NavLink></li>
            <li><NavLink to="/all-books" className={linkStyle}>All Books</NavLink></li>
            <li><NavLink to="/about" className={linkStyle}>About Us</NavLink></li>
            <li><NavLink to="/contact" className={linkStyle}>Contact</NavLink></li>
        </>
    );

    return (
        <div className="navbar bg-white/90 backdrop-blur-md sticky top-0 z-[100] shadow-sm border-b px-4 md:px-10 transition-all duration-300">
            
            <div className="navbar-start">
                <div className="dropdown">
                    <label tabIndex={0} className="btn btn-ghost lg:hidden p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </label>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[100] p-4 shadow-2xl bg-base-100 rounded-2xl w-52 border font-medium space-y-2">
                        {navLinks}
                        {user && <li><NavLink to="/my-borrowed" className={linkStyle}>My Books</NavLink></li>}
                    </ul>
                </div>
                
                <Link to="/" className="flex items-center gap-2 ml-2 lg:ml-0 group">
                    <FaBookReader className="text-2xl text-primary group-hover:rotate-12 transition-transform" />
                    <span className="text-xl md:text-2xl font-black tracking-tighter text-primary italic">
                        LMS<span className="text-slate-800">PRO</span>
                    </span>
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal gap-8 px-1">
                    {navLinks}
                    {user && <li><NavLink to="/my-borrowed" className={linkStyle}>My Books</NavLink></li>}
                </ul>
            </div>

            <div className="navbar-end gap-2">
                {user ? (
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-circle avatar ring-2 ring-primary/10 hover:ring-primary transition-all p-0.5">
                            <div className="w-10 rounded-full shadow-inner border border-slate-100">
                                <img 
                                    src={user?.photoURL || `https://ui-avatars.com/api/?name=${user?.displayName || 'User'}&background=random`} 
                                    alt="Profile" 
                                />
                            </div>
                        </label>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[100] p-4 shadow-2xl bg-base-100 rounded-[1.5rem] w-72 border border-slate-100 overflow-hidden">
                            {/* User Header Info */}
                            <div className="flex flex-col items-center gap-2 mb-4 p-4 bg-slate-50 rounded-2xl">
                                <div className="avatar">
                                    <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                        <img src={userPhoto} alt="Profile" />
                                    </div>
                                </div>
                                <div className="text-center w-full">
                                    <p className="font-black text-slate-800 text-base truncate">{user?.displayName || "Reader"}</p>
                                    <p className="text-[10px] text-slate-400 font-bold truncate uppercase tracking-widest">{user?.email}</p>
                                </div>
                            </div>
                            
                            {/* Dashboard Options */}
                            <div className="space-y-1">
                                <li>
                                    <Link to="/dashboard" className="flex items-center gap-3 py-3 font-bold text-slate-700 hover:bg-primary/5 hover:text-primary rounded-xl transition-all">
                                        <FaThLarge className="text-lg opacity-70" /> 
                                        <span>User Dashboard</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/my-borrowed" className="flex items-center gap-3 py-3 font-bold text-slate-700 hover:bg-primary/5 hover:text-primary rounded-xl transition-all">
                                        <FaBook className="text-lg opacity-70" /> 
                                        <span>Borrowed Books</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/profile-settings" className="flex items-center gap-3 py-3 font-bold text-slate-700 hover:bg-primary/5 hover:text-primary rounded-xl transition-all">
                                        <FaUserEdit className="text-lg opacity-70" /> 
                                        <span>Profile Settings</span>
                                    </Link>
                                </li>
                            </div>
                            
                            <div className="divider my-2 opacity-50"></div>
                            
                            <li>
                                <button 
                                    onClick={logout} 
                                    className="btn btn-error btn-sm w-full text-white font-bold rounded-xl normal-case hover:shadow-lg hover:shadow-error/20 transition-all gap-2"
                                >
                                    <FaSignOutAlt /> Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                ) : (
                    <div className="flex items-center gap-3">
                        <Link 
                            to="/login" 
                            className="text-slate-600 font-bold hover:text-primary transition-colors hidden sm:block px-4 py-2"
                        >
                            Login
                        </Link>
                        <Link 
                            to="/register" 
                            className="btn btn-primary btn-sm md:btn-md text-white px-6 rounded-xl shadow-lg shadow-primary/20 normal-case font-black border-none"
                        >
                            Join Free
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;