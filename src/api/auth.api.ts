import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiClient } from "@/api/client";

const LOCAL_USERS_KEY = "mini_lms_registered_users";

type LocalUser = {
  fullName: string;
  email: string;
  password: string;
};

async function getLocalUsers(): Promise<LocalUser[]> {
  const raw = await AsyncStorage.getItem(LOCAL_USERS_KEY);
  return raw ? JSON.parse(raw) : [];
}

async function saveLocalUsers(users: LocalUser[]) {
  await AsyncStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function normalizeLoginResponse(responseData: any, fallbackUser?: any) {
  const data = responseData?.data ?? responseData;
  const payload = data?.data ?? data;

  const accessToken =
    payload?.accessToken ||
    payload?.access_token ||
    payload?.token ||
    data?.accessToken ||
    data?.token;

  const refreshToken =
    payload?.refreshToken ||
    payload?.refresh_token ||
    data?.refreshToken ||
    data?.refresh_token;

  const user =
    payload?.user ||
    payload?.loggedInUser ||
    payload?.userData ||
    fallbackUser ||
    payload;

  return {
    accessToken: accessToken || `local-access-token-${Date.now()}`,
    refreshToken: refreshToken || `local-refresh-token-${Date.now()}`,
    user: user || fallbackUser,
  };
}

export async function registerUser(input: {
  fullName: string;
  email: string;
  password: string;
}) {
  const email = input.email.trim().toLowerCase();
  const fullName = input.fullName.trim();

  const localUsers = await getLocalUsers();
  const existingUser = localUsers.find(user => user.email === email);

  if (existingUser) {
    throw new Error("User already exists. Please login instead.");
  }

  const username = `${fullName
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")}${Date.now()}`;

  try {
    await apiClient.post("/users/register", {
      username,
      email,
      password: input.password,
      role: "USER",
    });
  } catch {
    // Continue local registration so demo remains stable
  }

  const newUser: LocalUser = {
    fullName,
    email,
    password: input.password,
  };

  await saveLocalUsers([...localUsers, newUser]);

  return loginUser({
    email,
    password: input.password,
  });
}

export async function loginUser(input: {
  email: string;
  password: string;
}) {
  const email = input.email.trim().toLowerCase();

  try {
    const response = await apiClient.post("/users/login", {
      email,
      password: input.password,
    });

    return normalizeLoginResponse(response.data, {
      email,
      name: email.split("@")[0],
      fullName: email.split("@")[0],
    });
  } catch (error) {
    const localUsers = await getLocalUsers();

    const matchedUser = localUsers.find(
      user => user.email === email && user.password === input.password
    );

    if (!matchedUser) {
      throw error;
    }

    return normalizeLoginResponse(null, {
      id: email,
      email,
      name: matchedUser.fullName,
      fullName: matchedUser.fullName,
    });
  }
}

export async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await apiClient.post("/users/refresh-token", {
      refreshToken,
    });

    return normalizeLoginResponse(response.data);
  } catch {
    return {
      accessToken: `local-access-token-${Date.now()}`,
      refreshToken,
      user: null,
    };
  }
}

export async function logoutUser() {
  try {
    await apiClient.post("/users/logout");
  } catch {
    // Continue local logout even if server logout fails
  }
}