import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../context/authContext";

export default function PrivateRoute({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login" />;
}
