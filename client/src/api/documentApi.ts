import api from "./axios";

export const uploadDocuments = async (formData: FormData) => {
  const response = await api.post(
    "/api/citizen/documents/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const getDocuments = async () => {
  const response = await api.get("/api/citizen/documents");
  return response.data;
};