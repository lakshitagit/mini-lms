import axios, { AxiosError } from "axios";
import { getAccessToken, getRefreshToken, saveAccessToken } from "../services/authStorage";

export const apiClient = axios.create({
  baseURL: "https://api.freeapi.app/api/v1",
  timeout: 15000,
});

apiClient.interceptors.request.use(async config => {
  const token = await getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const originalRequest: any = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();

        if (!refreshToken) {
          return Promise.reject(error);
        }

        const response = await axios.post(
          "https://api.freeapi.app/api/v1/users/refresh-token",
          { refreshToken }
        );

        const newAccessToken =
          response.data?.data?.accessToken ||
          response.data?.accessToken;

        if (newAccessToken) {
          await saveAccessToken(newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        }
      } catch {
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export async function requestWithRetry<T>(
  request: () => Promise<T>,
  retries = 2
): Promise<T> {
  try {
    return await request();
  } catch (error) {
    if (retries <= 0) throw error;

    await new Promise(resolve => setTimeout(resolve, 700));
    return requestWithRetry(request, retries - 1);
  }
}