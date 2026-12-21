import { useState, type ReactNode } from "react";
import { jwtDecode } from "jwt-decode";
import { AuthContext } from "./AuthContext";

export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userLogin, setUserLogin] = useState(() =>
    localStorage.getItem("userToken"),
  );
  const userId = userLogin
    ? jwtDecode<{ user: string }>(userLogin).user
    : "";

  return (
    <AuthContext.Provider value={{ userLogin, setUserLogin, userId }}>
      {children}
    </AuthContext.Provider>
  );
}
