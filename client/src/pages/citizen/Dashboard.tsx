import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  User,
  FileText,
  MapPin,
  History,
  Landmark,
  CheckCircle
} from "lucide-react";

const Dashboard = () => {
  const cards = [
    {
      title: "Create Profile",
      description: "Complete your citizen profile.",
      icon: <User size={32} />,
      link: "/citizen/profile",
      color: "bg-blue-600"
    },
    {
      title: "Upload Documents",
      description: "Upload identity and address proof.",
      icon: <FileText size={32} />,
      link: "/citizen/documents",
      color: "bg-green-600"
    },
    {
      title: "Address Change",
      description: "Submit new address request.",
      icon: <MapPin size={32} />,
      link: "/citizen/address-request",
      color: "bg-purple-600"
    },
    {
      title: "Request History",
      description: "Track all submitted requests.",
      icon: <History size={32} />,
      link: "/citizen/history",
      color: "bg-orange-500"
    },
    {
      title: "Government Records",
      description: "View synchronized records.",
      icon: <Landmark size={32} />,
      link: "/citizen/government-records",
      color: "bg-cyan-600"
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="bg-white rounded-xl shadow p-6">

          <h1 className="text-3xl font-bold text-blue-700">
            Citizen Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome to the National Identity Address Synchronization Portal
          </p>

        </div>

        {/* Status Card */}

        <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">

          <div>

            <h2 className="text-xl font-semibold">
              Profile Status
            </h2>

            <p className="text-gray-500 mt-2">
              Complete your profile and upload all required documents before submitting an address change request.
            </p>

          </div>

          <div className="flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg">

            <CheckCircle size={20} />

            Ready

          </div>

        </div>

        {/* Feature Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {cards.map((card) => (

            <Link
              key={card.title}
              to={card.link}
              className="bg-white rounded-xl shadow hover:shadow-xl transition p-6"
            >

              <div
                className={`${card.color} w-16 h-16 rounded-lg text-white flex items-center justify-center`}
              >
                {card.icon}
              </div>

              <h2 className="text-xl font-bold mt-5">
                {card.title}
              </h2>

              <p className="text-gray-500 mt-2">
                {card.description}
              </p>

            </Link>

          ))}

        </div>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;