import { useNavigate, Link } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));

  function handleClick() {
    navigate("/login");
  }

  return (
    <section className="hero">
      <h1>Fast & Reliable Taxi Booking</h1>
      <p>
        Book a taxi anytime, anywhere. Safe rides with professional drivers.
      </p>

      <Link to={user ? "/bookride" : "/login"} className="link-btn">
        Book Your Ride
      </Link>
      {/* <button className="book-btn" onClick={handleClick}>
        Book Your Ride
      </button> */}
    </section>
  );
}
