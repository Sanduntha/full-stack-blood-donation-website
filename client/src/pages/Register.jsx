import { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Register = () => {
    const navigate = useNavigate();
    const { register, isAuthenticated } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'patient',
        blood_group: '',
        contact: '',
        address: ''
    });

    const { name, email, password, role, blood_group, contact, address } = formData;

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard');
        }
    }, [isAuthenticated, navigate]);

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = e => {
        e.preventDefault();
        register(formData);
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mt-6">
            <h2 className="text-3xl font-bold text-center text-primary mb-6">Create Account</h2>
            <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1 md:col-span-2">
                    <label className="block text-gray-700">Full Name</label>
                    <input type="text" name="name" value={name} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                    <label className="block text-gray-700">Email Address</label>
                    <input type="email" name="email" value={email} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                    <label className="block text-gray-700">Password</label>
                    <input type="password" name="password" value={password} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div>
                    <label className="block text-gray-700">I am a</label>
                    <select name="role" value={role} onChange={onChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary">
                        <option value="patient">Patient / Receive Blood</option>
                        <option value="donor">Donor / Give Blood</option>
                        <option value="admin">Admin / Hospital</option>
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700">Blood Group</label>
                    <select name="blood_group" value={blood_group} onChange={onChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary">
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
                    <label className="block text-gray-700">Contact Number</label>
                    <input type="text" name="contact" value={contact} onChange={onChange} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>
                <div className="col-span-1 md:col-span-2">
                    <label className="block text-gray-700">Address / City</label>
                    <input type="text" name="address" value={address} onChange={onChange} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary" />
                </div>

                <div className="col-span-1 md:col-span-2 mt-4">
                    <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg hover:bg-red-700 transition duration-300 font-bold">
                        Register
                    </button>
                </div>
            </form>
            <p className="mt-4 text-center text-gray-600">
                Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link>
            </p>
        </div>
    );
};

export default Register;
