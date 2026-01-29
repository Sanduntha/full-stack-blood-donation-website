import { useState } from 'react';
import axios from 'axios';

const FindDonor = () => {
    const [bloodGroup, setBloodGroup] = useState('');
    const [donors, setDonors] = useState([]);
    const [searched, setSearched] = useState(false);

    const onSearch = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.get(`http://localhost:5000/api/requests/donors?blood_group=${bloodGroup}`);
            setDonors(res.data);
            setSearched(true);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-dark mb-6">Find Details of Donor</h1>

            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <form onSubmit={onSearch} className="flex gap-4">
                    <select
                        value={bloodGroup}
                        onChange={(e) => setBloodGroup(e.target.value)}
                        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        required
                    >
                        <option value="">Select Blood Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                    </select>
                    <button type="submit" className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700 transition">
                        Search
                    </button>
                </form>
            </div>

            {searched && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {donors.length > 0 ? (
                        donors.map(donor => (
                            <div key={donor.id} className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
                                <h3 className="text-xl font-bold">{donor.name}</h3>
                                <p className="text-gray-600"><strong>Blood Group:</strong> {donor.blood_group}</p>
                                <p className="text-gray-600"><strong>Contact:</strong> {donor.contact}</p>
                                <p className="text-gray-600"><strong>Address:</strong> {donor.address || 'N/A'}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-600 text-center col-span-2">No donors found with this blood group.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default FindDonor;
