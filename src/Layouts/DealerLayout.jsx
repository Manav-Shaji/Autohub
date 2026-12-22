import { Outlet } from "react-router-dom";
import DealerNavbar from "../Admin/components/DealerNavbar.jsx";
import DealerSideNavbar from "../Admin/components/DealerSideNavbar.jsx";

function DealerLayout(props) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <DealerNavbar {...props} />
      <div className="d-flex flex-grow-1">
        <DealerSideNavbar />
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default DealerLayout;
