import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLoggedOut } from "../redux/userSlice.js";

function Profile() {
  const user = useSelector((state) => state.user.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    dispatch(userLoggedOut());
    navigate("/");
  };

  return (
    <main className="container py-5">
      <section className="mx-auto p-4 border rounded-4" style={{ maxWidth: 600 }}>
        <p className="text-uppercase text-muted">Your AutoHub account</p>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
        <p>Saved cars and comparisons are kept separately for this account.</p>
        <div className="d-flex flex-wrap gap-2">
          <Link className="btn btn-outline-primary" to="/favourites">My favourites</Link>
          <button className="btn btn-outline-secondary" type="button" onClick={handleLogout}>Sign out</button>
        </div>
      </section>
    </main>
  );
}

export default Profile;
