import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link className="brand" to="/">
          <span className="brand-mark">A</span>
          <span>AutoHub</span>
        </Link>
        <span>Find a car that fits your journey.</span>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/">Listings</Link>
        <Link to="/favourites">Favourites</Link>
        <Link to="/compare">Compare</Link>
      </nav>
      <span className="footer-copyright">© 2026 AutoHub</span>
    </footer>
  );
}

export default Footer;
