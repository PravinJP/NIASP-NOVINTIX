import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {

  const { role } = useAuth();

  return (

    <aside className="w-64 bg-blue-700 text-white min-h-screen p-6">

      <h1 className="text-2xl font-bold mb-10">

        NIASP

      </h1>

      {

        role === "ROLE_CITIZEN" ? (

          <nav className="space-y-3">

            <NavLink
              to="/citizen/dashboard"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/citizen/profile"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Create Profile
            </NavLink>

            <NavLink
              to="/citizen/documents"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Upload Documents
            </NavLink>

            <NavLink
              to="/citizen/address-request"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Address Request
            </NavLink>

            <NavLink
              to="/citizen/history"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Request History
            </NavLink>

            <NavLink
              to="/citizen/government-records"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Government Records
            </NavLink>

          </nav>

        ) : (

          <nav className="space-y-3">

            <NavLink
              to="/officer/dashboard"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/officer/pending"
              className="block hover:bg-blue-600 p-3 rounded"
            >
              Pending Requests
            </NavLink>

          </nav>

        )

      }

    </aside>

  );

};

export default Sidebar;