import { createContext, useContext, useState, type ReactNode } from "react";
import api from "./api";
import type {RegisterForm,Role,User} from "./types";

// What the backend returns after a successful login
interface Session {
  access: string;
  refresh: string;
  user: User;
}

// What every page can get from useAuth()
interface AuthValue {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (form: RegisterForm) => Promise<void>;
  googleLogin: (credential: string, role: Role) => Promise<void>;
  logout: () => void;
}

// Create the context (starts as null, filled by AuthProvider)
const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }:{ children: ReactNode }) {
    // Load the user from localStorage on first render (if they were logged in)
    const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? (JSON.parse(saved) as User) : null;
  });

  // Save the token and user in localStorage, then update state
  function saveSession(data:Session,setUser:(u:User | null) => void) {
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  }

  //Login in with email and password
  async function login(email: string, password: string) {
    const res = await api.post<Session>("/auth/login/", { email, password });
    saveSession(res.data, setUser);
console.log("Access token received:", !!res.data.access);
console.log("Refresh token received:", !!res.data.refresh);
  }

  // Register a new user and log them in
  async function register(form: RegisterForm) {
    await api.post("/auth/register/", form);
    await login(form.email, form.password);
  }

  // Log in with Google and a role (donor, individual, organisation)
  async function googleLogin(credential: string, role: Role) {
    const res = await api.post<Session>("/auth/google/", { credential, role });
    saveSession(res.data, setUser);
  }

  // Clear the session and remove the user from state
  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth (): AuthValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}