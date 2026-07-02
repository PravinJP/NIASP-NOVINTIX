import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { registerUser } from "../../api/authApi";

interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

const Register = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>();

  const onSubmit = async (data: RegisterForm) => {

    try {

      setLoading(true);

      await registerUser({
        email: data.email,
        password: data.password,
        role: data.role,
      });

      toast.success("Registration Successful");

      navigate("/login");

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ??
          "Registration Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-slate-100">

      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          National Identity Address Synchronization Portal
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full mt-2 border rounded-lg p-3"
              {...register("email", {
                required: "Email is required",
              })}
            />

            <p className="text-red-500 text-sm">
              {errors.email?.message}
            </p>

          </div>

          <div>

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full mt-2 border rounded-lg p-3"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message:
                    "Password should be at least 6 characters",
                },
              })}
            />

            <p className="text-red-500 text-sm">
              {errors.password?.message}
            </p>

          </div>

          <div>

            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full mt-2 border rounded-lg p-3"
              {...register("confirmPassword", {
                required: "Confirm your password",
                validate: (value) =>
                  value === watch("password") ||
                  "Passwords do not match",
              })}
            />

            <p className="text-red-500 text-sm">
              {errors.confirmPassword?.message}
            </p>

          </div>

          <div>

            <label>Role</label>

            <select
              className="w-full mt-2 border rounded-lg p-3"
              {...register("role")}
            >

              <option value="ROLE_CITIZEN">
                Citizen
              </option>

              <option value="ROLE_OFFICER">
                Officer
              </option>

            </select>

          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >

            {loading
              ? "Creating Account..."
              : "Register"}

          </button>

        </form>

        <p className="text-center mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>

        </p>

      </div>

    </div>

  );

};

export default Register;