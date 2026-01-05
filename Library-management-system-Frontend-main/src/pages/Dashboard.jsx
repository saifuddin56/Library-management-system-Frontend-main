import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../components/context/Authprovider";
import Swal from "sweetalert2";

const Dashboard = () => {
    const { user, loading } = useContext(AuthContext);
    const [stats, setStats] = useState({});
    const [myBooks, setMyBooks] = useState([]);
    

const isAdmin = user?.email === "admin@library.com";

    useEffect(() => {
        if (!loading && user?.email) {
            if (isAdmin) {
                fetch('https://library-management-system-backend-three.vercel.app/api/admin-stats')
                    .then(res => res.json())
                    .then(data => setStats(data))
                    .catch(err => console.error("Stats fetch error:", err));
            } else {
                // Fetch Member Borrowed Books
                fetchBooks();
            }
        }
    }, [isAdmin, user, loading]);

    const fetchBooks = () => {
        fetch(`https://library-management-system-backend-three.vercel.app/api/my-borrowed/${user?.email}`)
            .then(res => res.json())
            .then(data => setMyBooks(data))
            .catch(err => console.error("Books fetch error:", err));
    };

    // --- ADMIN ACTIONS ---
    const handleAddBook = (e) => {
        e.preventDefault();
        const form = e.target;
        const newBook = {
            title: form.title.value,
            author: form.author.value,
            image: form.image.value,
            category: form.category.value,
            totalCopies: parseInt(form.copies.value),
            availableCopies: parseInt(form.copies.value),
            rating: 5
        };

        fetch('https://library-management-system-backend-three.vercel.app/api/add-book', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(newBook)
        })
        .then(res => res.json())
        .then(data => {
            if (data._id) {
                Swal.fire("Success", "Book added successfully!", "success");
                form.reset();
                setStats(prev => ({ ...prev, totalBooks: prev.totalBooks + 1 }));
            }
        });
    };

    // --- MEMBER ACTIONS ---
    const handleReturn = (recordId, bookId) => {
        fetch('https://library-management-system-backend-three.vercel.app/api/return-book', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ recordId, bookId })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                Swal.fire("Returned!", "Book returned successfully", "success");
                setMyBooks(myBooks.filter(item => item._id !== recordId));
            }
        });
    };

    if (loading) return <div className="flex justify-center p-20"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="p-5 md:p-10 bg-base-200 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black italic text-primary">
                            {isAdmin ? "ADMIN CONTROL PANEL" : "MEMBER DASHBOARD"}
                        </h1>
                        <p className="text-gray-500 uppercase text-xs tracking-widest font-bold">Welcome, {user?.displayName || 'User'}</p>
                    </div>
                    <div className="badge badge-primary p-4 hidden md:flex">{user?.email}</div>
                </header>

                {isAdmin ? (
                    /* ---------------- ADMIN VIEW ---------------- */
                    <div className="space-y-10">
                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="stat bg-white shadow rounded-2xl p-6 border-b-4 border-primary">
                                <div className="stat-title">Total Books</div>
                                <div className="stat-value text-primary">{stats.totalBooks || 0}</div>
                            </div>
                            <div className="stat bg-white shadow rounded-2xl p-6 border-b-4 border-secondary">
                                <div className="stat-title">Borrowed Records</div>
                                <div className="stat-value text-secondary">{stats.totalBorrowed || 0}</div>
                            </div>
                            <div className="stat bg-white shadow rounded-2xl p-6 border-b-4 border-accent">
                                <div className="stat-title">Registered Members</div>
                                <div className="stat-value text-accent">{stats.totalMembers || 0}</div>
                            </div>
                        </div>

                        {/* Add Book Form */}
                        <div className="card bg-white shadow-xl overflow-hidden">
                            <div className="bg-primary p-4 text-white font-bold">ADD NEW BOOK TO LIBRARY</div>
                            <form onSubmit={handleAddBook} className="card-body grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" name="title" placeholder="Book Title" className="input input-bordered w-full" required />
                                <input type="text" name="author" placeholder="Author Name" className="input input-bordered w-full" required />
                                <input type="text" name="image" placeholder="Image URL (e.g. https://...)" className="input input-bordered w-full" required />
                                <select name="category" className="select select-bordered w-full">
                                    <option value="Novel">Novel</option>
                                    <option value="Sci-Fi">Sci-Fi</option>
                                    <option value="Drama">Drama</option>
                                    <option value="History">History</option>
                                </select>
                                <input type="number" name="copies" placeholder="Total Quantity" className="input input-bordered w-full" required />
                                <button className="btn btn-primary md:col-span-2">Confirm and Save</button>
                            </form>
                        </div>
                    </div>
                ) : (
                    /* ---------------- MEMBER VIEW ---------------- */
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                            <h2 className="text-xl font-bold">My Borrowed Collection</h2>
                            <span className="badge badge-outline">{myBooks.length} Books</span>
                        </div>
                        <div className="p-6 overflow-x-auto">
                            {myBooks.length > 0 ? (
                                <table className="table w-full">
                                    <thead>
                                        <tr>
                                            <th>Book Details</th>
                                            <th>Borrowed On</th>
                                            <th>Due Date</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {myBooks.map(record => (
                                            <tr key={record._id} className="hover:bg-base-100 transition-colors">
                                                <td>
                                                    <div className="flex items-center space-x-3">
                                                        <div className="avatar">
                                                            <div className="mask mask-squircle w-12 h-16">
                                                                <img src={record.bookId?.image} alt="Cover" className="object-cover" />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold">{record.bookId?.title}</div>
                                                            <div className="text-sm opacity-50">{record.bookId?.category}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>{new Date(record.issueDate).toLocaleDateString()}</td>
                                                <td>
                                                    <span className={`font-bold ${new Date() > new Date(record.dueDate) ? 'text-error' : 'text-success'}`}>
                                                        {new Date(record.dueDate).toLocaleDateString()}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button 
                                                        onClick={() => handleReturn(record._id, record.bookId?._id)} 
                                                        className="btn btn-sm btn-primary"
                                                    >
                                                        Return
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="text-center py-10 opacity-50 italic">
                                    You have no active borrowed books.
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;


//admin@library.com
//admin1234