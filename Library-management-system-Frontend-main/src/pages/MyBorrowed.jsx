import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from "../components/context/Authprovider";
import Swal from 'sweetalert2';
import { FaUndo, FaCalendarTimes, FaClock, FaBook } from 'react-icons/fa';

const MyBorrowed = () => {
    const { user } = useContext(AuthContext);
    const [borrowedBooks, setBorrowedBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBorrowedBooks = () => {
        if (user?.email) {
            setLoading(true);
            fetch(`https://library-management-system-backend-three.vercel.app/api/my-borrowed/${user.email}`)
                .then(res => res.json())
                .then(data => {
                    setBorrowedBooks(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    };

    useEffect(() => {
        fetchBorrowedBooks();
    }, [user]);

    const handleReturn = (recordId, bookId) => {
        Swal.fire({
            title: "Return Book?",
            text: "Are you sure you want to return this book to the library?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3b82f6",
            cancelButtonColor: "#f43f5e",
            confirmButtonText: "Yes, Return it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch('https://library-management-system-backend-three.vercel.app/api/return-book', {
                    method: 'POST',
                    headers: { 'content-type': 'application/json' },
                    body: JSON.stringify({ recordId, bookId })
                })
                .then(res => res.json())
                .then(data => {
                    if(data.success) {
                        Swal.fire("Success!", "Book returned successfully.", "success");
                        // local state update for instant feedback
                        setBorrowedBooks(borrowedBooks.filter(book => book._id !== recordId));
                    }
                });
            }
        });
    };

    if (loading) return <div className="flex justify-center p-20"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-4xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            <FaBook className="text-primary" /> MY READING LIST
                        </h1>
                        <p className="text-gray-500 font-medium mt-1">Manage your borrowed books and track return deadlines.</p>
                    </div>
                    <div className="stats shadow bg-white rounded-2xl border border-slate-200">
                        <div className="stat px-8">
                            <div className="stat-title font-bold text-xs uppercase tracking-widest">Books Borrowed</div>
                            <div className="stat-value text-primary text-3xl">{borrowedBooks.length}</div>
                        </div>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
                    <div className="overflow-x-auto">
                        <table className="table w-full border-separate border-spacing-y-0">
                            <thead className="bg-slate-900 text-white uppercase text-[11px] tracking-[0.2em]">
                                <tr>
                                    <th className="py-5 pl-8">Book Information</th>
                                    <th>Borrowed Date</th>
                                    <th>Deadline</th>
                                    <th>Status</th>
                                    <th className="pr-8 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {borrowedBooks.map(book => {
                                    const isOverdue = new Date() > new Date(book.dueDate);
                                    return (
                                        <tr key={book._id} className="hover:bg-slate-50/80 transition-colors group">
                                            <td className="py-5 pl-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="avatar">
                                                        <div className="w-14 h-20 rounded-xl shadow-md ring-1 ring-slate-200 overflow-hidden group-hover:ring-primary/30 transition-all">
                                                            <img src={book.bookId?.image} alt="cover" className="object-cover" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-slate-800 text-lg">{book.bookId?.title}</div>
                                                        <div className="text-xs font-bold text-primary uppercase tracking-tighter bg-primary/5 px-2 py-0.5 rounded-md inline-block mt-1">
                                                            {book.bookId?.category}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="font-medium text-slate-500">
                                                <div className="flex items-center gap-2">
                                                    <FaClock className="text-slate-300" />
                                                    {new Date(book.issueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                </div>
                                            </td>
                                            <td className={`font-black ${isOverdue ? 'text-rose-500' : 'text-slate-700'}`}>
                                                <div className="flex items-center gap-2">
                                                    <FaCalendarTimes className={isOverdue ? 'text-rose-500' : 'text-slate-300'} />
                                                    {new Date(book.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                </div>
                                            </td>
                                            <td>
                                                {isOverdue ? (
                                                    <span className="badge badge-error gap-1 text-[10px] font-black text-white px-3 py-3">OVERDUE</span>
                                                ) : (
                                                    <span className="badge badge-success gap-1 text-[10px] font-black text-white px-3 py-3">ACTIVE</span>
                                                )}
                                            </td>
                                            <td className="pr-8 text-right">
                                                <button 
    onClick={() => handleReturn(book._id, book.bookId?._id)}
    className="..."
>
    <FaUndo className="mr-2" /> Return
</button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Empty State */}
                    {borrowedBooks.length === 0 && (
                        <div className="p-20 text-center space-y-4">
                            <div className="text-6xl opacity-20">📚</div>
                            <h3 className="text-2xl font-black text-slate-400">Your bookshelf is empty!</h3>
                            <p className="text-slate-400 max-w-xs mx-auto">Explore our collection and start borrowing your favorite books today.</p>
                        </div>
                    )}
                </div>

                {/* Information Card for User */}
                <div className="mt-12 bg-blue-600 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl shadow-blue-200">
                    <div className="text-5xl opacity-50"><FaClock /></div>
                    <div className="flex-1 text-center md:text-left">
                        <h4 className="text-xl font-bold">Policy Reminder</h4>
                        <p className="text-blue-100 text-sm mt-1">Please return books on or before the due date to avoid fines and help other readers enjoy the collection. You can renew books by contacting the library staff.</p>
                    </div>
                    <button className="btn bg-white text-blue-600 border-none hover:bg-blue-50 px-8 rounded-2xl font-bold">Contact Librarian</button>
                </div>
            </div>
        </div>
    );
};

export default MyBorrowed;