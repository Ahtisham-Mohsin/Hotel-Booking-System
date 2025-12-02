import { useLocation } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import Deluxe from './pages/Deluxe';
import Executive from './pages/Executive';
import Royal from './pages/Royal';
import Booking from './pages/Booking';
import Reserve from './pages/Reserve';
import Hotels from './pages/hotels';
import LahoreHotels from './pages/lahore';
import KarachiHotels from './pages/karachi';
import IslamabadHotels from './pages/islamabad';
import Login from './pages/Login';
import Register from './pages/Register';

// Dashboards
import AdminDashboard from './pages/AdminDashboard';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import UserDashboard from './pages/UserDashboard';

function AppContent() {
  const location = useLocation();
  const hideNavAndFooter = [
    '/login',
    '/register',
    '/UserDashboard',
    '/AdminDashboard',
    '/ReceptionistDashboard',
    '/'
  ].includes(location.pathname);

  return (
    <>
      {!hideNavAndFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/deluxe" element={<Deluxe />} />
        <Route path="/executive" element={<Executive />} />
        <Route path="/royal" element={<Royal />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/reserve" element={<Reserve />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/lahore" element={<LahoreHotels />} />
        <Route path="/hotels/karachi" element={<KarachiHotels />} />
        <Route path="/hotels/islamabad" element={<IslamabadHotels />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/ReceptionistDashboard" element={<ReceptionistDashboard />} />
        <Route path="/UserDashboard" element={<UserDashboard />} />
      </Routes>
      {!hideNavAndFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
