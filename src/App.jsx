import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import { Toaster } from "react-hot-toast";
import AdminLogin from "./pages/Login/AdminLogin";
import DoctorLogin from "./pages/Login/DoctorLogin";
import UserLogin from "./pages/Login/UserLogin";
import UserDashboard from "./pages/Dashboard/UserDashboard";
import UserAppointments from "./pages/UserDashboardOtherRoutes/UserAppointments";
import UserRecords from "./pages/UserDashboardOtherRoutes/UserRecords";
import UserSettings from "./pages/UserDashboardOtherRoutes/UserSettings";

import PublicRoute from "./routes/PublicRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./layouts/UserDashboardLayout";
import Doctors from "./components/user-dashboard/Doctors";
import Appointments from "./components/user-dashboard/Appoitments";
import UserDoctors from "./pages/UserDashboardOtherRoutes/UserDoctors";
import QueueSystem from "./pages/UserDashboardOtherRoutes/QueueSystem";
import TokensPage from "./pages/UserDashboardOtherRoutes/TokensPage";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/Dashboard/AdminDashboard";
import AdminAppointments from "./pages/AdminDashboardRoutes/AdminAppoitments";
import AdminDoctors from "./pages/AdminDashboardRoutes/AdminDoctors";
import AdminRecords from "./pages/AdminDashboardRoutes/AdminRecords";

const App = () => {
  return (
    <>
      <Toaster position="top-center" />

      <Routes>
        <Route path="/" element={<Landing />} />

        {/* LOGIN ROUTES */}
        <Route path="/admin-login" element={<PublicRoute><AdminLogin /></PublicRoute>} />
        <Route path="/doctor/login" element={<PublicRoute><DoctorLogin /></PublicRoute>} />
        <Route path="/user/login" element={<PublicRoute><UserLogin /></PublicRoute>} />

        {/* USER DASHBOARD */}
        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute allowed={["user"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >

          {/* default page (overview) */}
          <Route index element={<UserDashboard />} />

          {/* nested pages */}
          <Route path="appointments" element={<UserAppointments />} />
          <Route path="records" element={<UserRecords />} />
          <Route path="queue" element={<QueueSystem />} />
          <Route path="tokens" element={<TokensPage />} />
          <Route path="doctors" element={<UserDoctors />} />
          <Route path="settings" element={<UserSettings />} />
        </Route>

        {/* ADMIN DASHBOARD ROUTES */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowed={["admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="records" element={<AdminRecords />} />
        </Route>


        {/* <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute allowed={["doctor"]}>
              <DoctorLayout />
            </ProtectedRoute>
          }
        >

        </Route> */}

      </Routes>
    </>
  );
};

export default App;
