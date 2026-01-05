import { useEffect, useState, useContext } from "react";
import BookCard from "./BookCard";
import { FaSearch, FaFilter } from "react-icons/fa";
import { AuthContext } from "../components/context/Authprovider";
import Swal from 'sweetalert2';
import axios from 'axios';

const AllBooks = () => {
    const { user } = useContext(AuthContext);
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // ডাটা ফেচ করার ফাংশন
    const fetchBooks = () => {
        setLoading(true);
        axios.get('https://library-management-system-backend-three.vercel.app/api/books')
            .then(res => {
                setBooks(res.data);
                setFilteredBooks(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    // Admin Delete Function
    const handleDeleteBook = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This book will be permanently removed from the library!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`https://library-management-system-backend-three.vercel.app/api/books/${id}`)
                    .then(res => {
                        if (res.data.deletedCount > 0) {
                            Swal.fire("Deleted!", "Book removed successfully.", "success");
                       
                            const remaining = books.filter(book => book._id !== id);
                            setBooks(remaining);
                        }
                    })
                    .catch(err => Swal.fire("Error", "Could not delete the book.", "error"));
            }
        });
    };

    // Handle Search and Filter Logic
    useEffect(() => {
        let result = books;
        if (selectedCategory !== "All") {
            result = result.filter(book => book.category === selectedCategory);
        }
        if (searchQuery) {
            result = result.filter(book =>
                book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                book.author.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        setFilteredBooks(result);
    }, [searchQuery, selectedCategory, books]);

    const categories = ["All", "Novel", "Sci-Fi", "Drama", "History", "Technology"];

    return (
        <div className="min-h-screen bg-slate-50 p-5 md:p-10">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:row justify-between items-center mb-10 gap-5">
                    <div>
                        <h2 className="text-4xl font-black text-slate-800 tracking-tight">EXPLORE COLLECTION</h2>
                        <p className="text-gray-500 font-medium">Discover your next favorite read from our vast archive.</p>
                    </div>
                    
                    <div className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search by title or author..."
                            className="input input-bordered w-full pl-12 shadow-sm focus:ring-2 focus:ring-primary h-14 rounded-xl border-none bg-white"
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <FaSearch className="absolute left-4 top-5 text-gray-400" />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-64 space-y-6">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-2 mb-4 font-bold text-slate-700">
                                <FaFilter className="text-primary" />
                                <span className="tracking-widest text-xs uppercase">Categories</span>
                            </div>
                            <div className="flex flex-wrap lg:flex-col gap-2">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`btn btn-sm justify-start normal-case rounded-xl border-none transition-all ${
                                            selectedCategory === cat 
                                            ? 'btn-primary text-white shadow-md' 
                                            : 'btn-ghost text-gray-500 hover:bg-slate-100'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-slate-900 p-6 rounded-3xl text-white shadow-xl hidden lg:block">
                            <h4 className="font-bold opacity-60 uppercase text-[10px] tracking-widest mb-1">Results Found</h4>
                            <p className="text-4xl font-black text-primary">{filteredBooks.length}</p>
                            <p className="text-xs mt-3 opacity-50 leading-relaxed">Matching your current search and filter criteria.</p>
                        </div>
                    </aside>

                    {/* Main Content Area */}
                    <main className="flex-1">
                        {loading ? (
                            <div className="flex justify-center items-center h-64">
                                <span className="loading loading-spinner loading-lg text-primary"></span>
                            </div>
                        ) : (
                            <>
                                {filteredBooks.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {filteredBooks.map(book => (
                                            <BookCard 
                                                key={book._id} 
                                                book={book} 
                                                handleDeleteBook={handleDeleteBook}
                                                isAdmin={user?.email === 'admin@library.com'} 
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-20 bg-white rounded-[2rem] shadow-sm border-2 border-dashed border-slate-200">
                                        <div className="text-6xl mb-4">📖</div>
                                        <h3 className="text-xl font-bold text-slate-800">No books found!</h3>
                                        <p className="text-slate-400 mt-2">Try adjusting your filters or search keywords.</p>
                                        <button 
                                            onClick={() => {setSelectedCategory("All"); setSearchQuery("")}}
                                            className="btn btn-primary btn-sm mt-6 rounded-xl px-6"
                                        >
                                            Reset Filters
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AllBooks;