import { useEffect, useState } from "react";
import apiService from "../services/api";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("token");
    if (token && token !== "undefined") {
      try {
        const res = await apiService.getMe();
        setUser(res.data.user);
      } catch (error) {
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  };

  const login = async (credentials) => {
    const res = await apiService.login(credentials);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
    return res;
  };

  const register = async (userData) => {
    const res = await apiService.register(userData);
    localStorage.setItem("token", res.data.token);
    setUser(res.data.user);
    return res;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const updateUser = (userData) => {
    setUser(userData);
  };

  return {
    user,
    loading,
    login,
    register,
    logout,
    updateUser,
  };
};
