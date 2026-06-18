import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import Appointments from './pages/Appointments';
import RoomBooking from './pages/RoomBooking';
import FoodOrders from './pages/FoodOrders';
import Pharmacy from './pages/Pharmacy';
import Reviews from './pages/Reviews';
import Bill from './pages/Bill';
import MedicarCenter from './pages/MedicarCenter';
import ThankYou from './pages/ThankYou';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/doctors" element={
          <ProtectedRoute><Doctors /></ProtectedRoute>
        } />
        <Route path="/patients" element={
          <ProtectedRoute><Patients /></ProtectedRoute>
        } />
        <Route path="/appointments" element={
          <ProtectedRoute><Appointments /></ProtectedRoute>
        } />
        <Route path="/rooms" element={<ProtectedRoute><RoomBooking /></ProtectedRoute>} />
        <Route path="/food" element={<ProtectedRoute><FoodOrders /></ProtectedRoute>} />
        <Route path="/pharmacy" element={<ProtectedRoute><Pharmacy /></ProtectedRoute>} />
        <Route path="/reviews" element={<ProtectedRoute><Reviews /></ProtectedRoute>} />
        <Route path="/bill" element={<ProtectedRoute><Bill /></ProtectedRoute>} />
        <Route path="/center" element={<MedicarCenter />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;