"use client";

import { useState, useEffect, useCallback } from "react";
import type { User, UserRole } from "@/lib/types";
import { users } from "@/lib/mock-data";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUserRole = localStorage.getItem("userRole");
      if (storedUserRole) {
        const loggedInUser = users.find(u => u.role === storedUserRole);
        setUser(loggedInUser || null);
      }
    } catch (error) {
      console.error("Failed to access localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((role: UserRole) => {
    const userToLogin = users.find(u => u.role === role);
    if (userToLogin) {
      try {
        localStorage.setItem("userRole", role);
        setUser(userToLogin);
      } catch (error) {
         console.error("Failed to access localStorage", error);
      }
      return userToLogin;
    }
    return null;
  }, []);

  const logout = useCallback(() => {
    try {
       localStorage.removeItem("userRole");
       setUser(null);
    } catch (error) {
        console.error("Failed to access localStorage", error);
    }
  }, []);

  return { user, loading, login, logout };
}
