import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

  const navigate = useNavigate();

  const { email, role, logout } = useAuth();

  const handleLogout = () => {

    logout();

    navigate("/login");

  };

  return (

    <header className="h-16 bg-white shadow flex items-center justify-between px-8">

      <div>

        <h2 className="text-xl font-bold text-blue-700">

          NIASP

        </h2>

      </div>

      <div className="flex items-center gap-6">

        <div className="text-right">

          <p className="font-semibold">

            {email}

          </p>

          <p className="text-xs text-gray-500">

            {role}

          </p>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >

          Logout

        </button>

      </div>

    </header>

  );

};

export default Navbar;