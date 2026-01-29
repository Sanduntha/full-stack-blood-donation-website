import { useState, useEffect } from 'react';
import axios from 'axios';

const Inventory = () => {
    const [inventory, setInventory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchInventory = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/inventory');
                setInventory(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchInventory();
    }, []);

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-dark mb-6">Blood Inventory Status</h1>

            {loading ? (
                <p>Loading...</p>
            ) : inventory.length === 0 ? (
                <p>No inventory data available.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Simplified view - Group by blood type? Or just list items */}
                    {/* For now list items as per API */}
                    {inventory.map(item => (
                        <div key={item.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow border-t-4 border-primary">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-3xl font-bold text-primary">{item.blood_group}</span>
                                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Stock</span>
                            </div>
                            <p className="text-gray-600 mb-1"><strong>Quantity:</strong> {item.quantity} Units</p>
                            <p className="text-gray-600 mb-1"><strong>Storage:</strong> {item.storage_area || 'Main Bank'}</p>
                            <p className="text-sm text-gray-500 mt-2">Expires: {item.expiry_date || 'N/A'}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Inventory;
