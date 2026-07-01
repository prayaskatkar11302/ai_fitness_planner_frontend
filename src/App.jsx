import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import ViewPlan from "./pages/ViewPlan";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/MainLayout";
import PublicNavbar from "./components/PublicNavbar";

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route
        path="/"
        element={
          <>
            <PublicNavbar />
            <Login />
          </>
        }
      />

      <Route
        path="/register"
        element={
          <>
            <PublicNavbar />
            <Register />
          </>
        }
      />

      {/* Protected Routes */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<History />} />
        <Route path="/plan/:id" element={<ViewPlan />} />
      </Route>

    </Routes>
  );
}

export default App;