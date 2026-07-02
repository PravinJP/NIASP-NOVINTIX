import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getGovernmentRecords,
  getProfile
} from "../../api/citizenApi";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  ShieldCheck
} from "lucide-react";

interface GovernmentRecord {

  passportAddress: string;

  panAddress: string;

  drivingLicenseAddress: string;

  voterIdAddress: string;

}

const GovernmentRecords = () => {

  const [record, setRecord] =
    useState<GovernmentRecord | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadGovernmentRecords();

  }, []);

  const loadGovernmentRecords = async () => {

    try {

      const citizen = await getProfile();

      const response =
        await getGovernmentRecords(citizen.id);

      setRecord(response);

    } catch {

      toast.error("Unable to fetch Government Records");

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <DashboardLayout>

        <div className="text-center text-xl">

          Loading...

        </div>

      </DashboardLayout>

    );

  }

  if (!record) {

    return (

      <DashboardLayout>

        <div className="bg-white rounded-xl shadow p-8 text-center">

          No synchronized records found.

        </div>

      </DashboardLayout>

    );

  }

  const cards = [

    {
      title: "Passport",
      address: record.passportAddress
    },

    {
      title: "PAN",
      address: record.panAddress
    },

    {
      title: "Driving License",
      address: record.drivingLicenseAddress
    },

    {
      title: "Voter ID",
      address: record.voterIdAddress
    }

  ];

  return (

    <DashboardLayout>

      <div className="space-y-8">

        <div className="bg-white rounded-xl shadow p-6">

          <h1 className="text-3xl font-bold text-blue-700">

            Government Records

          </h1>

          <p className="text-gray-500 mt-2">

            Address synchronized across connected
            government systems.

          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {

            cards.map((item) => (

              <div
                key={item.title}
                className="bg-white rounded-xl shadow p-6"
              >

                <div className="flex justify-between">

                  <div className="flex items-center gap-3">

                    <ShieldCheck
                      className="text-blue-600"
                    />

                    <h2 className="font-bold text-xl">

                      {item.title}

                    </h2>

                  </div>

                  <CheckCircle2
                    className="text-green-600"
                  />

                </div>

                <div className="mt-5">

                  <p className="text-gray-500 text-sm">

                    Updated Address

                  </p>

                  <div className="mt-2 bg-gray-100 rounded-lg p-4">

                    {item.address}

                  </div>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </DashboardLayout>

  );

};

export default GovernmentRecords;