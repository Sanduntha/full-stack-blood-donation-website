import { Link, useLocation } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const { isAuthenticated, logout, user } = useContext(AuthContext);
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const onLogout = () => {
        logout();
    };

    const isActive = (path) => {
        return location.pathname === path ? 'text-primary font-bold bg-white/20' : 'text-white hover:text-red-100 hover:bg-white/10';
    };

    const linkClasses = (path) => `px-4 py-2 rounded-full transition-all duration-300 ${isActive(path)}`;

    const authLinks = (
        <div className="flex items-center space-x-2">
            <div className="hidden md:flex items-center mr-6 text-white/90 bg-white/10 px-4 py-1 rounded-full">
                <span className="text-sm mr-2">👤</span>
                <span className="font-medium text-sm">Hello, {user && user.name.split(' ')[0]}</span>
            </div>
            <Link to="/dashboard" className={linkClasses('/dashboard')}>Dashboard</Link>
            <Link to="/inventory" className={linkClasses('/inventory')}>Inventory</Link>
            {user?.role === 'patient' && <Link to="/request-blood" className={linkClasses('/request-blood')}>Request</Link>}
            <Link to="/find-donor" className={linkClasses('/find-donor')}>Find Donors</Link>
            <a onClick={onLogout} href="#!" className="px-4 py-2 rounded-full border border-white/40 text-white hover:bg-white hover:text-primary transition-all duration-300 ml-4 font-medium">
                Logout
            </a>
        </div>
    );

    const guestLinks = (
        <div className="flex items-center space-x-4">
            <Link to="/login" className="text-white hover:text-red-100 font-medium transition-colors">Login</Link>
            <Link to="/register" className="bg-white text-primary px-6 py-2 rounded-full font-bold shadow-lg hover:bg-red-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">Register</Link>
        </div>
    );

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="text-white text-2xl font-black flex items-center gap-2 tracking-tight group">
                    <span className="text-3xl filter drop-shadow-md group-hover:animate-pulse">🩸</span>
                    <span className="group-hover:text-red-50 transition-colors">Blood<span className="font-light">Link</span></span>
                </Link>
                {isAuthenticated ? authLinks : guestLinks}
            </div>
        </nav>
    );
};

export default Navbar;
