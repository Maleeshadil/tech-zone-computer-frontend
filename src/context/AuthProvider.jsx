import { useState, useEffect } from "react";
import { setAccessToken, clearAccessToken } from "../utils/tokenStore.js";
import api from "../utils/api.js";
import { AuthContext } from "./authContext.js";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { accessToken, user } = response.data.data.data;
      setAccessToken(accessToken);
      setUser(user);
      return response;
    } catch (error) {
      clearAccessToken();
      setUser(null);
      setLoading(false);
      throw error;
    }
  };

  const googleLogin = async (credential) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/google", {
        access_token: credential,
      });
      const { accessToken, user } = response.data.data;
      setAccessToken(accessToken);
      setUser(user);
      return response;
    } catch (error) {
      clearAccessToken();
      setUser(null);
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      clearAccessToken();
      setUser(null);
    }
  };

  // Auto login on refresh
  useEffect(() => {
    const initAuth = async () => {
      try {
        const res = await api.get("/auth/refresh-token");
        const { accessToken, user } = res.data.data;
        setAccessToken(accessToken);
        setUser(user);
      } catch {
        clearAccessToken();
        setUser(null);
        // window.location.href = "/login"; // Redirect to login on failure
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, googleLogin, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
