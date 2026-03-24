import React from "react";

import NavBar from "./Components/NavBar";
import Footer from "./Components/FooterPage";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";
import RcExperience from "./pages/RcExperience";
import Events from "./pages/Events";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./utils/ProtectedRoutes";
import AdminRoute from "./utils/AdminRoute";
import TicketPage from "./pages/TicketPage";
import SlotsPage from "./pages/SlotsPage";
import AdminPage from "./pages/AdminPage";
import AdminUsers from "./pages/AdminPages/AdminUsers";
import AdminEvents from "./pages/AdminPages/AdminEvents";
import AdminBookings from "./pages/AdminPages/AdminBookings";
import AdminCategories from "./pages/AdminPages/AdminCategories";
import AdminSlots from "./pages/AdminPages/AdminSlots";
import MainLayout from "./utils/MainLayout";
import RegisterPage from "./pages/Register";
import LoginPages from "./pages/LoginPages";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";
import BookingPage from "./pages/BookingPage";
import ContactPage from "./pages/ContactPage";

const App = () => {
  return (
    <AuthProvider>
      <div>
        <Toaster />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/RcExperience" element={<RcExperience />} />
            <Route path="/Events" element={<Events />} />
            <Route path="/my-bookings" element={<BookingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/TicketPage" element={<TicketPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/slots" element={<SlotsPage />} />
            </Route>
          </Route>
          <Route path="/login" element={<LoginPages />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}></Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/events" element={<AdminEvents />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/categories" element={<AdminCategories />} />
            <Route path="/admin/slots" element={<AdminSlots />} />
          </Route>

          {/* error pages */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </div>
    </AuthProvider>
  );
};

export default App;
