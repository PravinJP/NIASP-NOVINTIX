import api from "./axios";

export const getPendingRequests = async () => {

  const response = await api.get(
    "/api/officer/pending"
  );

  return response.data;

};

export const reviewRequest = async (
  requestId: number,
  data: any
) => {

  const response = await api.put(
    `/api/officer/review/${requestId}`,
    data
  );

  return response.data;

};