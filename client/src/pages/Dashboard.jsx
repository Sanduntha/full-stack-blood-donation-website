import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-dark mb-6">Dashboard</h1>

            <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-primary">
                <h2 className="text-2xl font-bold mb-4">Welcome, {user?.name}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <p className="text-gray-600"><strong>Email:</strong> {user?.email}</p>
                        <p className="text-gray-600"><strong>Role:</strong> <span className="uppercase">{user?.role}</span></p>
                    </div>
                    <div>
                        <p className="text-gray-600"><strong>Blood Group:</strong> {user?.blood_group || 'N/A'}</p>
                        <p className="text-gray-600"><strong>Contact:</strong> {user?.contact || 'N/A'}</p>
                    </div>
                </div>
            </div>

            {/* Role specific actions can go here */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {user?.role === 'donor' && (
                    <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-100">
                        <h3 className="text-xl font-bold text-indigo-800 mb-2">Donor Actions</h3>
                        <p className="mb-4">You are registered as a donor. Thank you for your service!</p>
                        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Update Availability</button>
                    </div>
                )}

                <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                    <h3 className="text-xl font-bold text-red-800 mb-2">Requests & Status</h3>
                    <p className="mb-4">Check status of your blood requests or find donors.</p>
                    <button className="bg-red-600 text-white px-4 py-2 rounded">View My Requests</button>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
