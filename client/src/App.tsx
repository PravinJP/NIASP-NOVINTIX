import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import CitizenDashboard from "./pages/citizen/Dashboard";
import CreateProfile from "./pages/citizen/CreateProfile";
import UploadDocuments from "./pages/citizen/UploadDocuments";
import AddressRequest from "./pages/citizen/AddressRequest";
import RequestHistory from "./pages/citizen/RequestHistory";
import GovernmentRecords from "./pages/citizen/GovernmentRecords";

import OfficerDashboard from "./pages/officer/Dashboard";
import PendingRequests from   "./pages/officer/PendingRequests";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Citizen */}

      <Route
        path="/citizen/dashboard"
        element={
          <ProtectedRoute role="ROLE_CITIZEN">
            <CitizenDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/citizen/profile"
        element={
          <ProtectedRoute role="ROLE_CITIZEN">
            <CreateProfile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/citizen/documents"
        element={
          <ProtectedRoute role="ROLE_CITIZEN">
            <UploadDocuments />
          </ProtectedRoute>
        }
      />

      <Route
        path="/citizen/address-request"
        element={
          <ProtectedRoute role="ROLE_CITIZEN">
            <AddressRequest />
          </ProtectedRoute>
        }
      />

      <Route
        path="/citizen/history"
        element={
          <ProtectedRoute role="ROLE_CITIZEN">
            <RequestHistory />
          </ProtectedRoute>
        }
      />

      <Route
        path="/citizen/government-records"
        element={
          <ProtectedRoute role="ROLE_CITIZEN">
            <GovernmentRecords />
          </ProtectedRoute>
        }
      />

      {/* Officer */}

      <Route
        path="/officer/dashboard"
        element={
          <ProtectedRoute role="ROLE_OFFICER">
            <OfficerDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/officer/pending"
        element={
          <ProtectedRoute role="ROLE_OFFICER">
            <PendingRequests />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;