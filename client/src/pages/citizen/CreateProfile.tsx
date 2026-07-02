import { useForm } from "react-hook-form";
import DashboardLayout from "../../layouts/DashboardLayout";
import { createProfile } from "../../api/citizenApi";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

interface FormData {
  fullName: string;
  nationalId: string;
  mobileNumber: string;
  dateOfBirth: string;
  currentAddress: string;
}

const CreateProfile = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {

    try {

      setLoading(true);

      await createProfile(data);

      toast.success("Profile Created Successfully");

      navigate("/citizen/documents");

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ||
        "Failed to create profile"
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <DashboardLayout>

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold text-blue-700 mb-8">

          Create Citizen Profile

        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>

            <label>Full Name</label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              {...register("fullName", {
                required: "Required"
              })}
            />

            <p className="text-red-500">
              {errors.fullName?.message}
            </p>

          </div>

          <div>

            <label>National ID</label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              {...register("nationalId", {
                required: "Required"
              })}
            />

          </div>

          <div>

            <label>Mobile Number</label>

            <input
              className="w-full border rounded-lg p-3 mt-2"
              {...register("mobileNumber", {
                required: "Required"
              })}
            />

          </div>

          <div>

            <label>Date Of Birth</label>

            <input
              type="date"
              className="w-full border rounded-lg p-3 mt-2"
              {...register("dateOfBirth", {
                required: "Required"
              })}
            />

          </div>

          <div>

            <label>Current Address</label>

            <textarea
              rows={4}
              className="w-full border rounded-lg p-3 mt-2"
              {...register("currentAddress", {
                required: "Required"
              })}
            />

          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 font-semibold"
          >

            {loading
              ? "Saving..."
              : "Save Profile"}

          </button>

        </form>

      </div>

    </DashboardLayout>

  );

};

export default CreateProfile;