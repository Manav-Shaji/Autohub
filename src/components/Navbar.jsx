import { Container, Navbar, Nav } from "react-bootstrap";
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
              <svg
                className="nav-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true">
                <path d="M3 11.5 12 4l9 7.5" />
                <path d="M5 10v9h14v-9M9 19v-5h6v5" />
              </svg>
              Browse
            </Nav.Link>

            <Nav.Link as={NavLink} to="/favourites">
              <svg
                className="nav-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
              Favourites
            </Nav.Link>

            <Nav.Link as={NavLink} to="/compare">
              <svg
                className="nav-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true">
                <path d="M8 7h11M8 12h11M8 17h11M4 7h.01M4 12h.01M4 17h.01" />
              </svg>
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
