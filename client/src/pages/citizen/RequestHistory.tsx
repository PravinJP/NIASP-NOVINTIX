import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getRequestHistory } from "../../api/addressApi";
import toast from "react-hot-toast";

interface RequestHistory {
  requestId: number;
  oldAddress: string;
  newAddress: string;
  reason: string;
  status: string;
  rejectionReasons: string[];
}

const RequestHistory = () => {

  const [requests, setRequests] = useState<RequestHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {

    try {

      const response = await getRequestHistory();

      setRequests(response);

    } catch {

      toast.error("Unable to load request history");

    } finally {

      setLoading(false);

    }

  };

  const getStatusColor = (status: string) => {

    switch (status) {

      case "APPROVED":
        return "bg-green-100 text-green-700";

      case "REJECTED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-yellow-100 text-yellow-700";

    }

  };

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-center text-xl mt-10">

          Loading...

        </div>

      </DashboardLayout>

    );

  }

  return (

    <DashboardLayout>

      <div className="space-y-6">

        <h1 className="text-3xl font-bold text-blue-700">

          Request History

        </h1>

        {

          requests.length === 0 ? (

            <div className="bg-white rounded-xl shadow p-10 text-center text-gray-500">

              No Requests Found

            </div>

          ) : (

            requests.map((request) => (

              <div
                key={request.requestId}
                className="bg-white rounded-xl shadow p-6"
              >

                <div className="flex justify-between">

                  <div>

                    <h2 className="font-bold text-xl">

                      Request #{request.requestId}

                    </h2>

                    <p className="text-gray-500 mt-2">

                      <strong>Reason :</strong> {request.reason}

                    </p>

                  </div>

                  <div>

                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                        request.status
                      )}`}
                    >

                      {request.status}

                    </span>

                  </div>

                </div>

                <div className="grid md:grid-cols-2 gap-6 mt-6">

                  <div>

                    <label className="font-semibold">

                      Old Address

                    </label>

                    <div className="mt-2 p-3 rounded-lg bg-gray-100">

                      {request.oldAddress}

                    </div>

                  </div>

                  <div>

                    <label className="font-semibold">

                      New Address

                    </label>

                    <div className="mt-2 p-3 rounded-lg bg-gray-100">

                      {request.newAddress}

                    </div>

                  </div>

                </div>

                {

                  request.status === "REJECTED" &&

                  request.rejectionReasons?.length > 0 && (

                    <div className="mt-6">

                      <h3 className="font-semibold text-red-600 mb-3">

                        Rejection Reasons

                      </h3>

                      <div className="flex flex-wrap gap-2">

                        {

                          request.rejectionReasons.map((reason, index) => (

                            <span
                              key={index}
                              className="bg-red-100 text-red-700 px-3 py-2 rounded-full text-sm"
                            >

                              {reason.replaceAll("_", " ")}

                            </span>

                          ))

                        }

                      </div>

                    </div>

                  )

                }

              </div>

            ))

          )

        }

      </div>

    </DashboardLayout>

  );

};

export default RequestHistory;