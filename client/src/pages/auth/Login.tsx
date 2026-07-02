import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { loginUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {

    try {

      setLoading(true);

      const response = await loginUser(data);

      login(
        response.token,
        response.role,
        response.email
      );

      toast.success("Login Successful");

      if (response.role === "ROLE_OFFICER") {

        navigate("/officer/dashboard");

      } else {

        navigate("/citizen/dashboard");

      }

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ||
          "Invalid Email or Password"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          NIASP
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          National Identity Address Synchronization Portal
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>

            <label className="font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full mt-2 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("email", {
                required: "Email is required",
              })}
            />

            <p className="text-red-500 text-sm">
              {errors.email?.message}
            </p>

          </div>

          <div>

            <label className="font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full mt-2 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              {...register("password", {
                required: "Password is required",
              })}
            />

            <p className="text-red-500 text-sm">
              {errors.password?.message}
            </p>

          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >

            {loading ? "Signing In..." : "Login"}

          </button>

        </form>

        <p className="text-center mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );

};

export default Login;