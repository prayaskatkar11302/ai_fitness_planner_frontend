import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import ViewPlan from "./pages/ViewPlan";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./components/MainLayout";


function App() {

  return (

    <>

      <Navbar />

      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/*<Route element={<MainLayout />}>*/}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />

          <Route
            path="/plan/:id"
            element={
              <ProtectedRoute>
                <ViewPlan />
              </ProtectedRoute>
            }
          />

        {/*</Route>*/}

      </Routes>
    </>

  );

}


export default App;