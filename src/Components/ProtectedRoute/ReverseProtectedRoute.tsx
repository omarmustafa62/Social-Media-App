import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export default function ReverseProtectedRoute({ children }: { children: ReactNode }) {

if (!localStorage.getItem("userToken")) {
    return <>{children}</>
} else {
    return <Navigate to={"/home"}/>
}



}
