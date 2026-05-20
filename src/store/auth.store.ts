import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { logoutUser } from "@/api/auth.api";
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  saveAccessToken,
  saveRefreshToken,
} from "@/services/authStorage";
import { useCourseStore } from "@/store/course.store";

const SESSION_USER_KEY = "logged_in_user";

function profileKey(email: string) {
  return `profile_${email.toLowerCase()}`;
}

type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isLoading: boolean;

  hydrateAuth: () => Promise<void>;
  setSession: (input: {
    accessToken?: string;
    refreshToken?: string;
    user: any;
  }) => Promise<void>;
  updateProfileImage: (imageUri: string) => Promise<void>;
  logout: () => Promise<void>;
};

function normalizeUser(user: any): User {
  const email = user?.email || "";

  return {
    id: String(user?._id || user?.id || email || Date.now()),
    name:
      user?.fullName ||
      user?.name ||
      email?.split("@")[0] ||
      "User",
    email,
    avatar:
      typeof user?.avatar === "string"
        ? user.avatar
        : user?.avatar?.url,
  };
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  refreshToken: null,
  isLoading: true,

  hydrateAuth: async () => {
    try {
      const [token, refreshToken, userRaw] = await Promise.all([
        getAccessToken(),
        getRefreshToken(),
        AsyncStorage.getItem(SESSION_USER_KEY),
      ]);

      const user: User | null = userRaw ? JSON.parse(userRaw) : null;

      if (user?.id) {
        await useCourseStore.getState().hydrateCourseState(user.id);
      }

      set({
        token,
        refreshToken,
        user,
        isLoading: false,
      });
    } catch {
      set({
        token: null,
        refreshToken: null,
        user: null,
        isLoading: false,
      });
    }
  },

  setSession: async ({ accessToken, refreshToken, user }) => {
    const normalizedUser = normalizeUser(user);

    let savedProfile: Partial<User> | null = null;

    if (normalizedUser.email) {
      const savedProfileRaw = await AsyncStorage.getItem(
        profileKey(normalizedUser.email)
      );

      savedProfile = savedProfileRaw ? JSON.parse(savedProfileRaw) : null;
    }

    const finalUser: User = {
      ...normalizedUser,
      name: savedProfile?.name || normalizedUser.name,
      avatar: savedProfile?.avatar || normalizedUser.avatar,
    };

    if (accessToken) {
      await saveAccessToken(accessToken);
    }

    if (refreshToken) {
      await saveRefreshToken(refreshToken);
    }

    await AsyncStorage.setItem(SESSION_USER_KEY, JSON.stringify(finalUser));

    if (finalUser.email) {
      await AsyncStorage.setItem(
        profileKey(finalUser.email),
        JSON.stringify(finalUser)
      );
    }

    await useCourseStore.getState().hydrateCourseState(finalUser.id);

    set(state => ({
      token: accessToken || state.token,
      refreshToken: refreshToken ?? state.refreshToken,
      user: finalUser,
      isLoading: false,
    }));
  },

  updateProfileImage: async imageUri => {
    const currentUser = get().user;

    if (!currentUser) return;

    const updatedUser: User = {
      ...currentUser,
      avatar: imageUri,
    };

    await AsyncStorage.setItem(SESSION_USER_KEY, JSON.stringify(updatedUser));

    if (updatedUser.email) {
      await AsyncStorage.setItem(
        profileKey(updatedUser.email),
        JSON.stringify(updatedUser)
      );
    }

    set({
      user: updatedUser,
    });
  },

  logout: async () => {
    try {
      await logoutUser();
    } catch {
      // Continue local logout even if API logout fails
    }

    await clearAuthTokens();

    // Remove only active session.
    // Per-email saved profile remains, so profile image can come back on next login.
    await AsyncStorage.removeItem(SESSION_USER_KEY);

    useCourseStore.getState().clearCourseState();

    set({
      token: null,
      refreshToken: null,
      user: null,
      isLoading: false,
    });
  },
}));