import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";
import { uploadDocuments } from "../../api/documentApi";

const UploadDocuments = () => {

  const navigate = useNavigate();

  const [passport, setPassport] = useState<File | null>(null);
  const [pan, setPan] = useState<File | null>(null);
  const [drivingLicense, setDrivingLicense] = useState<File | null>(null);
  const [voterId, setVoterId] = useState<File | null>(null);
  const [addressProof, setAddressProof] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const submit = async () => {

    if (
      !passport ||
      !pan ||
      !drivingLicense ||
      !voterId ||
      !addressProof
    ) {

      toast.error("Upload all required documents");

      return;

    }

    try {

      setLoading(true);

      const formData = new FormData();

      formData.append("passport", passport);
      formData.append("pan", pan);
      formData.append("drivingLicense", drivingLicense);
      formData.append("voterId", voterId);
      formData.append("addressProof", addressProof);

      await uploadDocuments(formData);

      toast.success("Documents Uploaded Successfully");

      navigate("/citizen/address-request");

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ||
        "Upload Failed"
      );

    } finally {

      setLoading(false);

    }

  };

  const FileInput = ({
    label,
    setter,
  }: {
    label: string;
    setter: React.Dispatch<React.SetStateAction<File | null>>;
  }) => (

    <div>

      <label className="font-semibold">
        {label}
      </label>

      <input
        type="file"
        className="w-full mt-2 border rounded-lg p-3"
        onChange={(e) =>
          setter(e.target.files?.[0] || null)
        }
      />

    </div>

  );

  return (

    <DashboardLayout>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-bold text-blue-700 mb-8">

          Upload Documents

        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <FileInput
            label="Passport"
            setter={setPassport}
          />

          <FileInput
            label="PAN Card"
            setter={setPan}
          />

          <FileInput
            label="Driving License"
            setter={setDrivingLicense}
          />

          <FileInput
            label="Voter ID"
            setter={setVoterId}
          />

          <FileInput
            label="Address Proof"
            setter={setAddressProof}
          />

        </div>

        <button
          onClick={submit}
          disabled={loading}
          className="mt-10 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >

          {loading
            ? "Uploading..."
            : "Upload Documents"}

        </button>

      </div>

    </DashboardLayout>

  );

};

export default UploadDocuments;