import React, { useEffect, useState } from 'react';
import BookCard from './BookCard';
import { Link } from 'react-router-dom';

const Home = () => {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        fetch('https://library-management-system-backend-three.vercel.app/api/books')
            .then(res => res.json())
            .then(data => setBooks(data.slice(0, 4)))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="bg-base-100">
            {/* 1. Hero Section with Gradient Overlay */}
            <div className="relative min-h-[600px] flex items-center justify-center bg-fixed bg-cover bg-center" 
                 style={{backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80')"}}>
                <div className="absolute inset-0 bg-black opacity-60"></div>
                <div className="relative z-10 text-center text-white px-4 max-w-4xl">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                        Knowledge is a <span className="text-primary">Journey</span>, Not a Destination
                    </h1>
                    <p className="text-xl mb-8 opacity-90 font-light">
                        Access thousands of digital and physical resources. Join our community of readers and thinkers today.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link to="/all-books" className="btn btn-primary px-8">Browse Collection</Link>
                        <button className="btn btn-outline btn-white text-white px-8">Join Member</button>
                    </div>
                </div>
            </div>

            {/* 2. Stats Section */}
            <div className="max-w-7xl mx-auto -mt-16 relative z-20 px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 shadow-2xl rounded-3xl overflow-hidden">
                    <div className="bg-white p-8 flex flex-col items-center border-r border-base-200">
                        <span className="text-4xl font-black text-primary">10k+</span>
                        <span className="text-gray-500 font-bold uppercase text-xs tracking-widest mt-2">Books Available</span>
                    </div>
                    <div className="bg-white p-8 flex flex-col items-center border-r border-base-200">
                        <span className="text-4xl font-black text-secondary">5k+</span>
                        <span className="text-gray-500 font-bold uppercase text-xs tracking-widest mt-2">Active Members</span>
                    </div>
                    <div className="bg-white p-8 flex flex-col items-center">
                        <span className="text-4xl font-black text-accent">24/7</span>
                        <span className="text-gray-500 font-bold uppercase text-xs tracking-widest mt-2">Online Access</span>
                    </div>
                </div>
            </div>

            {/* 3. Featured Books Section */}
            <div className="max-w-7xl mx-auto py-20 px-4">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-bold">Featured Books</h2>
                        <div className="h-1.5 w-20 bg-primary mt-2"></div>
                    </div>
                    <Link to="/all-books" className="btn btn-ghost text-primary font-bold">View All →</Link>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {books.length > 0 ? (
                        books.map(book => <BookCard key={book._id} book={book} />)
                    ) : (
                        <div className="col-span-4 text-center py-10">
                            <span className="loading loading-dots loading-lg text-primary"></span>
                        </div>
                    )}
                </div>
            </div>

            {/* 4. Why Choose Us (Information Section) */}
            <div className="bg-slate-50 py-20">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80" 
                             className="rounded-3xl shadow-2xl" alt="Library" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Our Excellence</h3>
                        <h2 className="text-4xl font-bold mb-6">A Modern Library for Modern Readers</h2>
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <div className="badge badge-primary p-3 mt-1">✓</div>
                                <div>
                                    <h4 className="font-bold">Automated Return System</h4>
                                    <p className="text-gray-500">Track your due dates and return books with a single click from your dashboard.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="badge badge-primary p-3 mt-1">✓</div>
                                <div>
                                    <h4 className="font-bold">Multi-Category Archive</h4>
                                    <p className="text-gray-500">From Sci-Fi to History, find books in over 20+ specialized categories.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="badge badge-primary p-3 mt-1">✓</div>
                                <div>
                                    <h4 className="font-bold">Member Exclusive Rewards</h4>
                                    <p className="text-gray-500">Early access to new arrivals and unlimited reading hours.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* 5. Newsletter Section */}
            <div className="max-w-5xl mx-auto my-20 px-4">
                <div className="bg-primary rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-10 rounded-full -mt-10 -ml-10"></div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Never Miss a New Arrival</h2>
                    <p className="mb-8 opacity-80">Subscribe to get weekly updates on new books and library events.</p>
                    <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
                        <input type="email" placeholder="Enter your email" className="input input-bordered w-full text-black" />
                        <button className="btn btn-neutral px-8">Subscribe</button>
                    </div>
                </div>
            </div>

            {/* 6. Footer (Mini) */}
            <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded">
                <div>
                    <p className="font-bold">LMS Pro <br/>Providing reliable library services since 1992</p> 
                    <p>Copyright © 2024 - All right reserved</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;