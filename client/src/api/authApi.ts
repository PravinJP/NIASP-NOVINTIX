import api from "./axios";

export interface RegisterRequest {
  email: string;
  password: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  role: string;
}

export const registerUser = async (
  data: RegisterRequest
) => {

  const response = await api.post(
    "/api/auth/register",
    data
  );

  return response.data;

};

export const loginUser = async (
  data: LoginRequest
): Promise<LoginResponse> => {

  const response = await api.post(
    "/api/auth/login",
    data
  );

  return response.data;

};