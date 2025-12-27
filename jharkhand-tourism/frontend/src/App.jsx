import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Destinations from './pages/Destinations';
import DestinationDetail from './pages/DestinationDetail';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import Itinerary from './pages/Itinerary';
import Events from './pages/Events';
import Marketplace from './pages/Marketplace';
import DestinationHotels from './pages/DestinationHotels';
import DestinationGuides from './pages/DestinationGuides';
import DestinationActivities from './pages/DestinationActivities';
import AIPlanner from './pages/AIPlanner';
import ProviderDashboard from './pages/ProviderDashboard';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:id" element={<DestinationDetail />} />
            <Route path="/events" element={<Events />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/itinerary" element={<Itinerary />} />
            <Route path="/destination/:id/hotels" element={<DestinationHotels />} />
            <Route path="/destination/:id/guides" element={<DestinationGuides />} />
            <Route path="/destination/:id/activities" element={<DestinationActivities />} />
            <Route
              path="/ai-planner"
              element={
                <ProtectedRoute>
                  <AIPlanner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/provider/dashboard"
              element={
                <ProtectedRoute>
                  <ProviderDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/booking/:id"
              element={
                <ProtectedRoute>
                  <Booking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
