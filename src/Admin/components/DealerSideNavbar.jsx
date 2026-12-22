import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function DealerSideNavbar() {
  const currentUser = useSelector((state) => state.user.currentUser);
  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/cars/manage", label: "Car listings" },
    ...(currentUser?.role === "admin"
      ? [{ to: "/admin/accounts", label: "Accounts" }]
      : []),
  ];

  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <nav className="nav flex-column gap-2" aria-label="Showroom navigation">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `admin-sidebar-link nav-link${isActive ? " active fw-semibold" : ""}`
            }>
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default DealerSideNavbar;
