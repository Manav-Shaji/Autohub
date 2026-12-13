import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { DEMO_ADMIN_EMAIL, userLoggedIn, userRegistered } from "../redux/userSlice.js";

function Auth() {
  const location = useLocation();
  const isRegistering = location.pathname === "/register";
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const accounts = useSelector((state) => state.user.accounts);
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));

    if (isRegistering) {
      const name = String(formData.get("name")).trim();
      const confirmPassword = String(formData.get("confirmPassword"));
      if (!name || password.length < 6 || password !== confirmPassword) {
        setMessage("Enter a name, use at least 6 characters, and confirm the same password.");
        return;
      }
      if (accounts.some((account) => account.email === email)) {
        setMessage("An account already uses this email.");
        return;
      }
      const role = email === DEMO_ADMIN_EMAIL ? "admin" : "user";
      dispatch(userRegistered({ name, email, password, role }));
      dispatch(userLoggedIn({ name, email, role }));
      navigate("/profile");
      return;
    }

    const account = accounts.find(
      (item) => item.email === email && item.password === password,
    );
    if (!account) {
      setMessage("Email or password is incorrect.");
      return;
    }
    dispatch(userLoggedIn({ name: account.name, email: account.email, role: account.role }));
    navigate(location.state?.from || "/");
  };

  return (
    <main className="container py-5">
      <section className="mx-auto p-4 border rounded-4 shadow-sm" style={{ maxWidth: 480 }}>
        <p className="text-uppercase text-muted">AutoHub account</p>
        <h1>{isRegistering ? "Create your account" : "Welcome back"}</h1>
        <form className="d-grid gap-3" onSubmit={handleSubmit}>
          {isRegistering && (
            <label>
              Full name
              <input className="form-control" name="name" autoComplete="name" required />
            </label>
          )}
          <label>
            Email
            <input className="form-control" name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input className="form-control" name="password" type="password" minLength="6" autoComplete={isRegistering ? "new-password" : "current-password"} required />
          </label>
          {isRegistering && (
            <label>
              Confirm password
              <input className="form-control" name="confirmPassword" type="password" minLength="6" autoComplete="new-password" required />
            </label>
          )}
          {message && <p className="text-danger mb-0" role="alert">{message}</p>}
          <button className="btn btn-primary" type="submit">
            {isRegistering ? "Create account" : "Sign in"}
          </button>
        </form>
        <p className="mt-3 mb-0">
          {isRegistering ? "Already registered?" : "New to AutoHub?"}{" "}
          <Link to={isRegistering ? "/login" : "/register"}>
            {isRegistering ? "Sign in" : "Create an account"}
          </Link>
        </p>
        <small className="d-block mt-3 text-muted">
          Demo only: account information is stored in this browser and is not secure authentication.
        </small>
        <small className="d-block mt-2 text-muted">
          Demo administrator: {DEMO_ADMIN_EMAIL}
        </small>
      </section>
    </main>
  );
}

export default Auth;
