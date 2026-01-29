import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RequestBlood = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        blood_group: '',
        quantity: 1,
        reason: '',
        needed_by: ''
    });

    const { blood_group, quantity, reason, needed_by } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                }
            };
            await axios.post('http://localhost:5000/api/requests', formData, config);
            alert('Request created successfully!');
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            alert('Error creating request');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-dark mb-6">Post Blood Requirement</h1>
            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <label className="block text-gray-700">Blood Group Needed</label>
                    <select name="blood_group" value={blood_group} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary">
                        <option value="">Select Group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700">Quantity (Units)</label>
                    <input type="number" name="quantity" value={quantity} onChange={onChange} min="1" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                    <label className="block text-gray-700">Reason / Patient Condition</label>
                    <textarea name="reason" value={reason} onChange={onChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"></textarea>
                </div>
                <div>
                    <label className="block text-gray-700">Needed By (Date)</label>
                    <input type="date" name="needed_by" value={needed_by} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-red-700 transition font-bold">
                    Post Requirement
                </button>
            </form>
        </div>
    );
};

export default RequestBlood;
