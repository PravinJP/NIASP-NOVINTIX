import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getPendingRequests,
  reviewRequest,
} from "../../api/officerApi";
import toast from "react-hot-toast";

const rejectionOptions = [
  "BLURRED_DOCUMENT",
  "ADDRESS_MISMATCH",
  "MISSING_DOCUMENT",
  "INVALID_ADDRESS_PROOF",
  "EXPIRED_DOCUMENT",
  "DUPLICATE_REQUEST",
];

const PendingRequests = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [selectedReasons, setSelectedReasons] = useState<string[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<number | null>(null);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const response = await getPendingRequests();
      setRequests(response);
    } catch {
      toast.error("Failed to load pending requests");
    }
  };

  const approve = async (id: number) => {
    try {
      await reviewRequest(id, {
        approved: true,
        rejectionReasons: [],
      });

      toast.success("Request Approved");

      loadRequests();
    } catch {
      toast.error("Approval Failed");
    }
  };

  const reject = async (id: number) => {
    if (selectedReasons.length === 0) {
      toast.error("Select at least one rejection reason");
      return;
    }

    try {
      await reviewRequest(id, {
        approved: false,
        rejectionReasons: selectedReasons,
      });

      toast.success("Request Rejected");

      setSelectedRequest(null);
      setSelectedReasons([]);

      loadRequests();
    } catch {
      toast.error("Rejection Failed");
    }
  };

  const toggleReason = (reason: string) => {
    if (selectedReasons.includes(reason)) {
      setSelectedReasons(
        selectedReasons.filter((r) => r !== reason)
      );
    } else {
      setSelectedReasons([...selectedReasons, reason]);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        <h1 className="text-3xl font-bold text-blue-700">
          Pending Requests
        </h1>

        {requests.length === 0 && (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            No Pending Requests
          </div>
        )}

        {requests.map((request) => (
          <div
            key={request.requestId}
            className="bg-white rounded-xl shadow p-6"
          >
            <h2 className="text-xl font-bold">
              Request #{request.requestId}
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mt-5">

              <div>
                <label className="font-semibold">
                  Current Address
                </label>

                <div className="bg-gray-100 rounded-lg p-3 mt-2">
                  {request.oldAddress}
                </div>
              </div>

              <div>
                <label className="font-semibold">
                  Requested Address
                </label>

                <div className="bg-gray-100 rounded-lg p-3 mt-2">
                  {request.newAddress}
                </div>
              </div>

            </div>

            <div className="mt-5">

              <label className="font-semibold">
                Reason
              </label>

              <div className="bg-gray-100 rounded-lg p-3 mt-2">
                {request.reason}
              </div>

            </div>

            <div className="flex gap-4 mt-8">

              <button
                onClick={() => approve(request.requestId)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
              >
                Approve
              </button>

              <button
                onClick={() =>
                  setSelectedRequest(request.requestId)
                }
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
              >
                Reject
              </button>

            </div>

            {selectedRequest === request.requestId && (

              <div className="mt-8 border-t pt-6">

                <h3 className="font-bold text-lg mb-4">
                  Select Rejection Reasons
                </h3>

                <div className="grid md:grid-cols-2 gap-3">

                  {rejectionOptions.map((reason) => (

                    <label
                      key={reason}
                      className="flex items-center gap-3"
                    >

                      <input
                        type="checkbox"
                        checked={selectedReasons.includes(reason)}
                        onChange={() => toggleReason(reason)}
                      />

                      {reason.replaceAll("_", " ")}

                    </label>

                  ))}

                </div>

                <button
                  onClick={() =>
                    reject(request.requestId)
                  }
                  className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
                >
                  Confirm Reject
                </button>

              </div>

            )}

          </div>
        ))}

      </div>
    </DashboardLayout>
  );
};

export default PendingRequests;