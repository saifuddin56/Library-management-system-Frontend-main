import React from 'react';
import { Outlet } from 'react-router-dom'; 
import Navbar from '../../components/Navbar'; 
import Footer from '../../components/Footer'; 
import ScrollToTop from '../ScrollToTop';

const Root = () => {
    return (
        <div className="font-sans antialiased text-slate-900 bg-white">
            <ScrollToTop />
            
            <Navbar />
            
            <main className="min-h-[calc(100vh-300px)]"> 
                <Outlet /> 
            </main>
            
            <Footer />
        </div>
    );
};

export default Root;