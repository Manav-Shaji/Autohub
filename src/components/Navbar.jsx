import { Container, Navbar, Nav } from "react-bootstrap";
import { Heart, House, List } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { toggleTheme } from "../redux/themeSlice.js";
import { userLoggedOut } from "../redux/userSlice.js";

function AppNavbar() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(userLoggedOut());
    navigate("/");
  };

  return (
    <Navbar expand="lg" className="app-navbar">
      <Container>
        <Navbar.Brand as={NavLink} to="/" aria-label="AutoHub home">
          <span className="brand-mark">AH</span>
          AutoHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" aria-label="Toggle navigation" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/">
              <House className="nav-icon" aria-hidden="true" />
              Browse
            </Nav.Link>

            <Nav.Link as={NavLink} to="/favourites">
              <Heart className="nav-icon" aria-hidden="true" />
              Favourites
            </Nav.Link>

            <Nav.Link as={NavLink} to="/compare">
              <List className="nav-icon" aria-hidden="true" />
              Compare
            </Nav.Link>
            {user ? (
              <>
                {["admin", "seller"].includes(user.role) && (
                  <Nav.Link as={NavLink} to="/dashboard">Manage cars</Nav.Link>
                )}
                <Nav.Link as={NavLink} to="/garage/dashboard">
                  My garage
                </Nav.Link>
                <Nav.Link as={NavLink} to="/profile">
                  My account
                </Nav.Link>
                <Nav.Link as="button" type="button" onClick={handleLogout}>
                  Sign out
                </Nav.Link>
              </>
            ) : (
              <Nav.Link as={NavLink} to="/login">
                Sign in
              </Nav.Link>
            )}
            <Nav.Link
              as="button"
              type="button"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              onClick={() => dispatch(toggleTheme())}
            >
              {theme === "light" ? "Dark mode" : "Light mode"}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
