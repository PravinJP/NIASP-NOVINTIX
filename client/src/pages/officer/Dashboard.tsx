import DashboardLayout from "../../layouts/DashboardLayout";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  CheckCircle,
  UserCheck
} from "lucide-react";

const Dashboard = () => {

  return (

    <DashboardLayout>

      <div className="space-y-8">

        <div className="bg-white shadow rounded-xl p-6">

          <h1 className="text-3xl font-bold text-blue-700">

            Verification Officer Dashboard

          </h1>

          <p className="text-gray-500 mt-2">

            Review citizen address change requests.

          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <Link
            to="/officer/pending"
            className="bg-white shadow rounded-xl p-6 hover:shadow-xl transition"
          >

            <ClipboardList
              size={40}
              className="text-blue-600"
            />

            <h2 className="text-xl font-bold mt-5">

              Pending Requests

            </h2>

            <p className="text-gray-500 mt-2">

              View all requests waiting for verification.

            </p>

          </Link>

          <div className="bg-white shadow rounded-xl p-6">

            <CheckCircle
              size={40}
              className="text-green-600"
            />

            <h2 className="text-xl font-bold mt-5">

              Approvals

            </h2>

            <p className="text-gray-500 mt-2">

              Address synchronization after approval.

            </p>

          </div>

          <div className="bg-white shadow rounded-xl p-6">

            <UserCheck
              size={40}
              className="text-purple-600"
            />

            <h2 className="text-xl font-bold mt-5">

              Verification

            </h2>

            <p className="text-gray-500 mt-2">

              Verify uploaded citizen documents.

            </p>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );

};

export default Dashboard;