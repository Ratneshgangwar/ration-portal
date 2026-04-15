import React, { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import BeneficiariesPage from './pages/BeneficiariesPage';
import TransactionsPage from './pages/TransactionsPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import FeedbackPage from './pages/FeedbackPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ShopDashboard from './pages/shop/ShopDashboard';
import './styles/globals.css';

function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is already logged in
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        const savedRole = localStorage.getItem('role');
        
        console.log('Checking saved session:', { token: !!token, userData, savedRole });
        
        if (token && userData) {
            try {
                const parsedUser = JSON.parse(userData);
                setUser(parsedUser);
                setIsLoggedIn(true);
                
                // Redirect to appropriate dashboard based on role
                if (parsedUser.role === 'admin') {
                    setCurrentPage('admin');
                } else if (parsedUser.role === 'shop_keeper') {
                    setCurrentPage('shop');
                } else {
                    setCurrentPage('dashboard');
                }
            } catch (err) {
                console.error('Failed to parse user data:', err);
                localStorage.clear();
            }
        }
        setLoading(false);
    }, []);

    const handleLogin = (userData) => {
        console.log('Login successful, user:', userData);
        setUser(userData);
        setIsLoggedIn(true);
        
        // Redirect based on role
        if (userData.role === 'admin') {
            setCurrentPage('admin');
        } else if (userData.role === 'shop_keeper') {
            setCurrentPage('shop');
        } else {
            setCurrentPage('dashboard');
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        setUser(null);
        setIsLoggedIn(false);
        setCurrentPage('home');
    };

    const navigateTo = (page) => {
        setCurrentPage(page);
    };

    if (loading) {
        return <div className="loader-container">Loading Annapurna Portal...</div>;
    }

    return (
        <div className="app">
            <Navbar 
                currentPage={currentPage}
                setCurrentPage={navigateTo}
                isLoggedIn={isLoggedIn}
                user={user}
                onLogout={handleLogout}
            />
            
            <main className="main-content">
                {/* Public Pages */}
                {currentPage === 'home' && <HomePage setCurrentPage={navigateTo} />}
                {currentPage === 'about' && <AboutPage />}
                {currentPage === 'login' && !isLoggedIn && <LoginPage onLogin={handleLogin} />}
                
                {/* Beneficiary Pages */}
                {currentPage === 'dashboard' && isLoggedIn && user?.role === 'beneficiary' && <DashboardPage user={user} />}
                {currentPage === 'beneficiaries' && isLoggedIn && user?.role === 'beneficiary' && <BeneficiariesPage user={user} />}
                {currentPage === 'transactions' && isLoggedIn && user?.role === 'beneficiary' && <TransactionsPage user={user} />}
                {currentPage === 'profile' && isLoggedIn && <ProfilePage user={user} />}
                {currentPage === 'feedback' && isLoggedIn && <FeedbackPage user={user} />}
                
                {/* Shop Keeper Pages */}
                {currentPage === 'shop' && isLoggedIn && user?.role === 'shop_keeper' && <ShopDashboard user={user} />}
                
                {/* Admin Pages */}
                {currentPage === 'admin' && isLoggedIn && user?.role === 'admin' && <AdminDashboard user={user} />}
            </main>
            
            <Footer />
        </div>
    );
}

export default App;