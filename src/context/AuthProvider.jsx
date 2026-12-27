import { useState, useEffect, useRef } from "react";
import { setAccessToken, clearAccessToken } from "../utils/tokenStore.js";
import api from "../utils/api.js";
import { AuthContext } from "./authContext.js";
import ThreeDotsAnimation from "../components/ThreeDotsAnimation.jsx";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const initialized = useRef(false);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { email, password });
      const { accessToken, user } = response.data.data;
      setAccessToken(accessToken);
      setUser(user);
      return response;
    } catch (error) {
      clearAccessToken();
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const googleLog = async (credential) => {
    setLoading(true);
    try {
      const response = await api.post("/auth/googleLogin", {
        access_token: credential,
      });
      const { accessToken, user } = response.data.data;
      setAccessToken(accessToken);
      setUser(user);
      return response;
    } catch (error) {
      clearAccessToken();
      setUser(null);
      throw error;
    } finally {
      setLoading(false);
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
      setLoading(false);
    }
  };

  // Auto login on refresh
  useEffect(() => {
    if (initialized.current) return;

    initialized.current = true;

    const initAuth = async () => {
      try {
        const res = await api.get("/auth/refresh-token");

        const { accessToken, user } = res.data.data;

        setAccessToken(accessToken);
        setUser(user);
      } catch {
        clearAccessToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, login, googleLog, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
