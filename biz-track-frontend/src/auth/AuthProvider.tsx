import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../api/api";

type User = { id: string; username: string; email: string; role: string } | null;

const AuthContext = createContext({
  user: null as User,
  login: async (username: string, password: string) => {console.log('u pogresnom loginu')},
  logout: () => {},
  loading: false,
});

export const AuthProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [user, setUser] = useState<User>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // optionally try to load user from token
    const token = localStorage.getItem("accessToken");
    if (token) {
      api.get("/auth/me").then(r => setUser(r.data)).catch(()=> setUser(null));
    }
  }, []);

  const login = async (username:string, password:string) => {
    setLoading(true);
    const res = await api.post("/auth/login", { username, password });
    console.log(res.data)
    localStorage.setItem("accessToken", res.data.accessToken);
    // optionally store refresh token based on backend
    const me = await api.get("/auth/me");
    setUser(me.data);
    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  return <AuthContext.Provider value={{user, login, logout, loading}}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
