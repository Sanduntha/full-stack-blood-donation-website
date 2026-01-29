import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="-mt-20"> {/* Offset for Fixed Navbar */}

            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-primary via-red-600 to-red-800 text-white min-h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-400 opacity-20 rounded-full blur-3xl"></div>

                <div className="container mx-auto px-6 text-center relative z-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-sm font-semibold mb-6 backdrop-blur-sm tracking-wide uppercase">Save Lives Today</span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight drop-shadow-lg">
                        Donate Blood, <br />
                        <span className="text-red-200">Be a Hero.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-red-100 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Your single donation can save three lives. Join our community to connect donors with those in need instantly.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6">
                        <Link to="/register" className="bg-white text-primary px-10 py-4 rounded-full text-xl font-bold shadow-2xl hover:bg-red-50 hover:shadow-white/20 hover:scale-105 transition-all duration-300">
                            Donate Now
                        </Link>
                        <Link to="/inventory" className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm">
                            Find Blood
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="container mx-auto px-6 py-20 -mt-24 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
                        <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                            🔍
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">Find Blood</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Search our real-time inventory to find the blood group you need in seconds. No more waiting during emergencies.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group md:-mt-8">
                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                            🏥
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">Request Blood</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Register as a patient and post your specific blood requirements to reach our network of donors instantly.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 group">
                        <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                            ❤️
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">Be a Donor</h3>
                        <p className="text-gray-500 leading-relaxed">
                            Sign up as a donor and manage your availability. Your small act of kindness creates a ripple of hope.
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats/Info Section */}
            <div className="bg-gray-50 py-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="mb-10 md:mb-0 md:w-1/2 pr-10">
                            <h2 className="text-4xl font-bold text-dark mb-6">Why Donate Blood?</h2>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <span className="text-primary mr-3 text-xl">✓</span>
                                    <span className="text-gray-600 text-lg">One donation can save up to 3 lives.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary mr-3 text-xl">✓</span>
                                    <span className="text-gray-600 text-lg">Blood cannot be manufactured; it only comes from generous donors.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-primary mr-3 text-xl">✓</span>
                                    <span className="text-gray-600 text-lg">Regular donation reduces the risk of heart disease for donors.</span>
                                </li>
                            </ul>
                            <Link to="/register" className="inline-block mt-8 text-primary font-bold hover:text-red-700 border-b-2 border-primary pb-1">Learn More →</Link>
                        </div>
                        <div className="md:w-1/2">
                            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
                                <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-4">
                                    <div>
                                        <p className="text-gray-500 text-sm uppercase font-semibold">Registered Donors</p>
                                        <p className="text-3xl font-black text-primary">1,250+</p>
                                    </div>
                                    <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center text-primary font-bold">D</div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-500 text-sm uppercase font-semibold">Lives Saved</p>
                                        <p className="text-3xl font-black text-green-600">3,500+</p>
                                    </div>
                                    <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">L</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
