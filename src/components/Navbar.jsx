import { useNavigate, Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const user = JSON.parse(sessionStorage.getItem("user"));

  const navigate = useNavigate();

  function handleLogout() {
    sessionStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <h2 className="logo">
        Book<span>_A_</span>Taxi
      </h2>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        {!user ? (
          <li>
            <Link to="/login">Login</Link>
          </li>
        ) : (
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
        )}
        <li>
          <Link to="/bookride">Book Ride</Link>
        </li>
        <li>
          <Link to="/mybookings">My Bookings</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/services">Services</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
