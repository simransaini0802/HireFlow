import { Navigate } from "react-router-dom";

const ProtectedRoute = ({
  children,
}) => {
  // GET USER

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // CHECK LOGIN

  if (!user) {
    return (
      <Navigate
        to="/candidate-login"
      />
    );
  }

  return children;
};

export default ProtectedRoute;