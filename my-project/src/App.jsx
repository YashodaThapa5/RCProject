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
import MainLayout from "./utils/MainLayout";
import RegisterPage from "./pages/Register";
import LoginPages from "./pages/LoginPages";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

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
            <Route element={<ProtectedRoute />}>
              <Route path="/slots" element={<SlotsPage />} />
            </Route>
          </Route>
          <Route path="/login" element={<LoginPages />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/TicketPage" element={<TicketPage />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          {/* error pages */}
          {/* <Route path="*" element={<NotFoundPage />} /> */}
        </Routes>
      </div>
    </AuthProvider>
  );
};

export default App;
