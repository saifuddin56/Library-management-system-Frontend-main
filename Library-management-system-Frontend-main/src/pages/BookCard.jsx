import React from 'react';
import { Link } from 'react-router-dom'; // Ensure this is correct based on your setup
import { FaStar, FaArrowRight } from 'react-icons/fa'; // Icons for better UI

const BookCard = ({ book, handleDeleteBook, isAdmin }) => {
    return (
        <div className="group relative bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-primary/20 hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-primary/20">
            
            {/* Image Container with Hover Animation */}
            <div className="relative h-72 overflow-hidden">
                <img 
                    src={book.image} 
                    alt={book.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 group-hover:rotate-1" 
                />
                
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <span className="text-white text-xs font-bold tracking-widest uppercase italic">Read Summary</span>
                </div>

                {/* Category Badge - Glassmorphism style */}
                <div className="absolute top-4 left-4 backdrop-blur-md bg-white/70 px-3 py-1 rounded-full border border-white/50">
                    <span className="text-[10px] font-black text-primary uppercase tracking-tighter">
                        {book.category}
                    </span>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 space-y-3 relative bg-white">
                {/* Rating & Stock Status */}
                <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-wider">
                    <div className="flex items-center gap-1 text-orange-400">
                        <FaStar /> <span>{book.rating}</span>
                    </div>
                    <div className={`${book.availableCopies > 0 ? 'text-green-500' : 'text-rose-500'} flex items-center gap-1`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse"></span>
                        {book.availableCopies > 0 ? `Available: ${book.availableCopies}` : 'Out of Stock'}
                    </div>
                </div>

                {/* Title & Author */}
                <div className="min-h-[60px]">
                    <h2 className="text-xl font-black text-slate-800 line-clamp-1 group-hover:text-primary transition-colors duration-300">
                        {book.title}
                    </h2>
                    <p className="text-sm text-slate-400 font-medium italic">by {book.author}</p>
                </div>

                {/* Action Button - Neon Hover Effect */}
                <div className="pt-2">
                    <Link 
                        to={`/book/${book._id}`} 
                        className="relative overflow-hidden inline-flex items-center justify-center w-full px-6 py-3 font-bold text-white transition-all duration-300 bg-slate-900 rounded-xl group-hover:bg-primary group-active:scale-95 shadow-lg shadow-slate-200"
                    >
                        <span className="relative flex items-center gap-2">
                            View Details <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                        </span>
                    </Link>
                    {isAdmin && (
                    <button 
                        onClick={() => handleDeleteBook(book._id)}
                        className="btn btn-error btn-sm text-white"
                    >
                        Delete
                    </button>
                )}
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
        </div>
    );
};

export default BookCard;