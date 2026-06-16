import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "../pages/auth/Login";

import HRLayout from "../layouts/HRLayout";
import EmployeeLayout from "../layouts/EmployeeLayout";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

/* Pages */
import Dashboard from "../pages/dashboard/Dashboard";
import Attendance from "../pages/attendance/Attendance";
// import Employees from "../pages/employees/Employees";
// import Profile from "../pages/profile/Profile";
// import MyLeaves from "../pages/leave/MyLeaves";

const AppRoutes = () => {
  return (
    <Routes>

      {/* Login */}

      <Route
        path="/"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />

      {/* HR Routes */}

      <Route
        element={
          <ProtectedRoute role="HR">
            <HRLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* <Route
          path="/employees"
          element={<Employees />}
        /> */}
      </Route>

      {/* Employee Routes */}

      <Route
        element={
          <ProtectedRoute role="EMPLOYEE">
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        {/* <Route
          path="/attendance"
          element={<Attendance />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/my-leaves"
          element={<MyLeaves />}
        /> */}
      </Route>

      {/* 404 */}

      <Route
        path="*"
        element={
          <Navigate to="/" />
        }
      />
    </Routes>
  );
};

export default AppRoutes;