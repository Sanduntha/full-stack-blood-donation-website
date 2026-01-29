import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import FindDonor from './pages/FindDonor';
import RequestBlood from './pages/RequestBlood';
import Navbar from './components/Navbar';
import { AuthProvider } from './context/AuthContext';

// Layout wrapper to conditionally apply padding
const Layout = ({ children }) => {
  const location = useLocation();
  // Home page has its own padding/hero handling, others need top padding for fixed navbar
  const isHome = location.pathname === '/';

  return (
    <div className={`min-h-screen bg-gray-50 text-gray-800 ${!isHome ? 'pt-24' : ''}`}>
      {children}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Layout>
          <div className="container mx-auto px-4 pb-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/find-donor" element={<FindDonor />} />
              <Route path="/request-blood" element={<RequestBlood />} />
            </Routes>
          </div>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
