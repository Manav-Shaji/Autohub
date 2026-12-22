import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

function Protect({ allowedRoles = ["admin", "seller"] }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const accounts = useSelector((state) => state.user.accounts || []);
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const registeredAccount = accounts.find(
    (account) =>
      account.email?.trim().toLowerCase() ===
      currentUser.email?.trim().toLowerCase(),
  );

  if (!registeredAccount || registeredAccount.status === "Inactive") {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(registeredAccount.role || currentUser.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default Protect;
