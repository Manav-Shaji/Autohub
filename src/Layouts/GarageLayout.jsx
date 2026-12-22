import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import GarageSideNavbar from "../User/components/GarageSideNavbar.jsx";

function GarageLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="d-flex flex-grow-1">
        <GarageSideNavbar />
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default GarageLayout;
