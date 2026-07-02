import api from "./axios";

export interface AddressRequest {
  newAddress: string;
  reason: string;
}

export const submitAddressRequest = async (
  data: AddressRequest
) => {

  const response = await api.post(
    "/api/citizen/address/request",
    data
  );

  return response.data;

};

export const getRequestHistory = async () => {

  const response = await api.get(
    "/api/citizen/address/requests"
  );

  return response.data;

};