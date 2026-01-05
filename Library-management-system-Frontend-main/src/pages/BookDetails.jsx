import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../components/context/Authprovider";
import { FaStar, FaChevronRight, FaBookOpen, FaUsers, FaCalendarAlt } from "react-icons/fa";
import Swal from "sweetalert2";

const BookDetails = () => {
    const { id } = useParams();
    const [book, setBook] = useState({});
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        setLoading(true);
        fetch(`https://library-management-system-backend-three.vercel.app/api/book/${id}`)
            .then(res => res.json())
            .then(data => {
                setBook(data);
                setLoading(false);
            });
    }, [id]);

    const handleBorrow = () => {
        if (!user) {
            Swal.fire("Authentication Required", "Please login first to borrow this book", "warning");
            return;
        }

        // Professional Modal for Return Date selection
        Swal.fire({
            title: `Borrow: ${book.title}`,
            text: "How many days would you like to keep this book?",
            input: 'number',
            inputValue: 7,
            inputAttributes: { min: 1, max: 14, step: 1 },
            showCancelButton: true,
            confirmButtonText: 'Confirm Borrow',
            confirmButtonColor: '#3b82f6',
        }).then((result) => {
            if (result.isConfirmed) {
                const borrowInfo = {
                    bookId: book._id,
                    userEmail: user?.email,
                    userName: user?.displayName || "Anonymous User",
                    days: result.value
                };

                fetch('https://library-management-system-backend-three.vercel.app/api/issue-book', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify(borrowInfo)
                })
                .then(res => res.json())
                .then(data => {
                    if (data.success) {
                        Swal.fire("Success!", "Book borrowed successfully. Check your dashboard.", "success");
                        setBook({ ...book, availableCopies: book.availableCopies - 1 });
                    } else {
                        Swal.fire("Oops!", data.message, "error");
                    }
                });
            }
        });
    };

    if (loading) return <div className="flex justify-center p-20"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            {/* Breadcrumb Navigation */}
            <div className="bg-white border-b py-4">
                <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 text-sm font-medium text-gray-500">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <FaChevronRight className="text-[10px]" />
                    <Link to="/all-books" className="hover:text-primary">All Books</Link>
                    <FaChevronRight className="text-[10px]" />
                    <span className="text-primary truncate max-w-[200px]">{book.title}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 mt-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Left Side: Book Cover with Glow Effect */}
                    <div className="lg:col-span-4 sticky top-10">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                            <div className="relative bg-white p-4 rounded-2xl shadow-2xl">
                                <img 
                                    src={book.image} 
                                    className="w-full rounded-xl shadow-inner object-cover" 
                                    alt={book.title} 
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Information Content */}
                    <div className="lg:col-span-8 space-y-8">
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-widest">
                                    {book.category}
                                </span>
                                <div className="flex items-center gap-1 text-orange-400 font-bold">
                                    <FaStar /> {book.rating || "4.5"}
                                </div>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-2">
                                {book.title}
                            </h1>
                            <p className="text-2xl text-gray-400 font-medium italic">by {book.author}</p>
                        </div>

                        {/* Extra Info Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-6 border-y border-gray-200">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl text-xl"><FaBookOpen /></div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-gray-400">Availability</p>
                                    <p className="font-black text-lg">{book.availableCopies} Copies</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-green-50 text-green-600 rounded-xl text-xl"><FaUsers /></div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-gray-400">Total Stock</p>
                                    <p className="font-black text-lg">{book.totalCopies || '10'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl text-xl"><FaCalendarAlt /></div>
                                <div>
                                    <p className="text-[10px] uppercase font-bold text-gray-400">Borrow Term</p>
                                    <p className="font-black text-lg">Max 14 Days</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-slate-800">About this Book</h3>
                            <p className="text-gray-600 leading-relaxed text-lg max-w-3xl">
                                {book.description || "No detailed description available for this book. This masterpiece explores themes of resilience and human connection, making it a must-read for anyone looking to expand their horizons."}
                            </p>
                        </div>

                        {/* Borrow Section Card */}
                        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
                            <div className="text-center md:text-left">
                                <h4 className="text-2xl font-bold">Ready to start reading?</h4>
                                <p className="text-white/60 text-sm">Borrow now and pick it up from our branch within 24 hours.</p>
                            </div>
                            <button 
                                onClick={handleBorrow}
                                disabled={book.availableCopies === 0}
                                className={`btn btn-lg px-10 rounded-2xl font-black text-white border-none transition-all duration-300 ${
                                    book.availableCopies > 0 
                                    ? 'bg-primary hover:bg-blue-600 hover:scale-105' 
                                    : 'bg-gray-700 cursor-not-allowed'
                                }`}
                            >
                                {book.availableCopies > 0 ? "CONFIRM BORROW" : "JOIN WAITLIST"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;