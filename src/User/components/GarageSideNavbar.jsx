import { NavLink } from "react-router-dom";

function GarageSideNavbar() {
  const links = [
    { to: "/garage/dashboard", label: "My garage" },
    { to: "/favourites", label: "Favourites" },
    { to: "/compare", label: "Compare" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <aside className="admin-sidebar border-end flex-shrink-0 p-3">
      <nav className="nav flex-column gap-2" aria-label="Garage navigation">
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

export default GarageSideNavbar;
