import api from "./axios";

export interface CitizenProfileRequest {
  fullName: string;
  nationalId: string;
  mobileNumber: string;
  dateOfBirth: string;
  currentAddress: string;
}

export const createProfile = async (
  data: CitizenProfileRequest
) => {
  const response = await api.post(
    "/api/citizen/profile",
    data
  );

  return response.data;
};

export const getProfile = async () => {
  const response = await api.get(
    "/api/citizen/profile"
  );

  return response.data;
};

export const getProfileStatus = async () => {
  const response = await api.get(
    "/api/citizen/profile/status"
  );

  return response.data;
};

export const getGovernmentRecords = async (citizenId: number) => {

  const response = await api.get(
    `/api/government-record/${citizenId}`
  );

  return response.data;

};