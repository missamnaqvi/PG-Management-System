import React, { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import "./App.css";
import Navbar from "./components/Layouts/navbar";
import Footer from "./components/Layouts/footer";
import HomePage from "./components/home";
import AuthenticationModule from "./components/Auth/LoginSignup";
import { setUser } from "./store/slices/authSlice";
import ProtectedRoute from "./components/ProtectorRoute";
import Unauthorized from "./components/Unauthorized";
import ResidentList from "./pages/PGOwner/Resident/ResidentList";
import ResidentRegistrationForm from "./components/Auth/ResidentRegistrationForm";
import UserProfile from "./components/Auth/ProfilePage";
import DashboardHome from "./components/Dashboards/DashboardHome";
import FeesDetail from "./pages/PGOwner/Fees/feesDetail";
import PGOwnerLayout from "./components/Layouts/PGOwnerLayout.jsx";
import ResidentDetail from "./pages/PGOwner/Resident/ResidentDetail";
import Settings from "./components/Dashboards/Settings.js";

function App() {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const loadUser = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/users/verify-token",
        {
          withCredentials: true,
        }
      );
      dispatch(
        setUser({
          user: data?.user,
          isAuthenticated: data?.isAuthenticated,
          loading: false,
          error: null,
        })
      ); // ✅ will set loading to false
    } catch (error) {
      console.error("Token verification failed", error);
      dispatch(setUser(null)); // ✅ clear user, stop loading
    }
  };
  useEffect(() => {
    loadUser();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="loader"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className=" w-full mx-auto">
      <Router>
        <Toaster />
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<AuthenticationModule />} />
          <Route path="*" element={<Unauthorized />} />
          <Route path="/student" element={<ResidentRegistrationForm />} />

          <Route element={<ProtectedRoute allowedRoles={["pg_owner"]} />}>
            <Route
              index
              element={<Navigate to="/pg_owner/dashboard" replace />}
            />
            <Route path="/pg_owner" element={<PGOwnerLayout />}>
              <Route path="/pg_owner/residentlist" element={<ResidentList />} />
              <Route path="/pg_owner/fees" element={<FeesDetail />} />
              <Route path="/pg_owner/dashboard" element={<DashboardHome />} />
              <Route path="/pg_owner/residents" element={<ResidentList />} />
              <Route path="/pg_owner/settings" element={<Settings />} />
              <Route
                path="/pg_owner/requests"
                element={<p>Request Section</p>}
              />
              <Route
                path="/pg_owner/settings"
                element={<p>Settings Panel</p>}
              />
              <Route path="/pg_owner/test" element={<ResidentList />}></Route>
              <Route path="/pg_owner/profile" element={<UserProfile />} />
              <Route
                path="/pg_owner/residentlist/detail"
                element={<ResidentDetail />}
              />
              <Route
                path="/pg_owner/reports"
                element={<p>Reports Section Coming Soon</p>}
              />
            </Route>
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["resident"]} />}>
            <Route path="/profile" element={<UserProfile />} />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            {/* <Route path="/admin" element={<PGOwnerDashboard />} /> */}
          </Route>

          <Route element={<ProtectedRoute allowedRoles={["pg-manager"]} />}>
            <Route
              path="/pg-manager"
              element={<div>Manager Dashboard</div>}
            ></Route>
          </Route>
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
