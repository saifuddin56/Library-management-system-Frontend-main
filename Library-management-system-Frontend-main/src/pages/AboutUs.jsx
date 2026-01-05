import React from 'react';
import { FaBookReader, FaGlobe, FaUsers, FaAward } from 'react-icons/fa';

const AboutUs = () => {
    const stats = [
        { id: 1, icon: <FaBookReader />, label: "Total Books", value: "15,000+" },
        { id: 2, icon: <FaUsers />, label: "Active Members", value: "5,000+" },
        { id: 3, icon: <FaGlobe />, label: "Digital Resources", value: "2,500+" },
        { id: 4, icon: <FaAward />, label: "Years of Service", value: "12+" },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-slate-900 py-24 px-6 text-center text-white overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66" alt="bg" className="w-full h-full object-cover" />
                </div>
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">
                        We Empower <span className="text-primary italic">Knowledge</span>
                    </h1>
                    <p className="text-lg text-slate-400 font-medium leading-relaxed">
                        LMS PRO is more than just a library management system. We are a digital gateway to millions of stories, facts, and inspirations. 
                    </p>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-black text-slate-800 mb-6 uppercase tracking-widest text-sm">Our Mission</h2>
                        <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">Providing seamless access to education for everyone.</h3>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Founded in 2012, our library started with just a few hundred books. Today, we serve thousands of students, researchers, and book lovers globally. Our platform integrates advanced AI to recommend books that match your interests perfectly.
                        </p>
                        <div className="space-y-4">
                            {['Modern reading environments', 'Advanced digital borrowing', 'Community-driven learning'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 font-bold text-slate-700">
                                    <span className="w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center text-xs">✓</span>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <img 
                            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da" 
                            className="rounded-[3rem] shadow-2xl" 
                            alt="Library" 
                        />
                        <div className="absolute -bottom-10 -left-10 bg-primary p-8 rounded-3xl text-white shadow-xl hidden md:block">
                            <p className="text-4xl font-black">100%</p>
                            <p className="text-sm font-bold opacity-80 uppercase tracking-widest">Free Digital Access</p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-32">
                    {stats.map(stat => (
                        <div key={stat.id} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300 text-center">
                            <div className="text-3xl text-primary mb-4 flex justify-center">{stat.icon}</div>
                            <h4 className="text-3xl font-black text-slate-800 mb-1">{stat.value}</h4>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutUs;