import { Link } from "react-router-dom";
import AppNavbar from "../components/Navbar";

function Unauthorized() {
  return (
    <>
      <AppNavbar />
      <main className="container py-5">
        <h1>403 - Unauthorized</h1>
        <p>You do not have permission to access this page.</p>
        <Link className="btn btn-primary" to="/">
          Return to listings
        </Link>
      </main>
    </>
  );
}

export default Unauthorized;
