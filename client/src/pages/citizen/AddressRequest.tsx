import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getProfile } from "../../api/citizenApi";
import { submitAddressRequest } from "../../api/addressApi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const AddressRequest = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [currentAddress, setCurrentAddress] = useState("");

    const [newAddress, setNewAddress] = useState("");

    const [reason, setReason] = useState("");

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const response = await getProfile();

            setCurrentAddress(response.currentAddress);

        } catch {

            toast.error("Unable to load profile");

        }

    };

    const submit = async () => {

        if (!newAddress || !reason) {

            toast.error("Fill all fields");

            return;

        }

        try {

            setLoading(true);

            await submitAddressRequest({

                newAddress,

                reason

            });

            toast.success("Request Submitted Successfully");

            navigate("/citizen/history");

        } catch (error: any) {

            toast.error(

                error?.response?.data?.message ||

                "Failed to submit request"

            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <DashboardLayout>

            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

                <h1 className="text-3xl font-bold text-blue-700 mb-8">

                    Address Change Request

                </h1>

                <div className="space-y-6">

                    <div>

                        <label className="font-semibold">

                            Current Address

                        </label>

                        <textarea

                            value={currentAddress}

                            readOnly

                            rows={4}

                            className="w-full mt-2 border rounded-lg p-3 bg-gray-100"

                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            New Address

                        </label>

                        <textarea

                            rows={4}

                            value={newAddress}

                            onChange={(e) =>

                                setNewAddress(e.target.value)

                            }

                            className="w-full mt-2 border rounded-lg p-3"

                        />

                    </div>

                    <div>

                        <label className="font-semibold">

                            Reason For Change

                        </label>

                        <input

                            value={reason}

                            onChange={(e) =>

                                setReason(e.target.value)

                            }

                            className="w-full mt-2 border rounded-lg p-3"

                            placeholder="Example : Job Transfer"

                        />

                    </div>

                    <button

                        onClick={submit}

                        disabled={loading}

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"

                    >

                        {

                            loading

                                ? "Submitting..."

                                : "Submit Request"

                        }

                    </button>

                </div>

            </div>

        </DashboardLayout>

    );

};

export default AddressRequest;