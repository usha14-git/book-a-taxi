import { useEffect, useState } from "react";
import { getUserBookings } from "../services/apiService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/mybookings.css";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const user = JSON.parse(sessionStorage.getItem("user"));

        if (!user) return;

        const data = await getUserBookings(user.id);
        setBookings(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchBookings();
  }, []);

  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <section className="bookings-section">
          <h1>My Bookings</h1>

          {bookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            <div className="booking-list">
              {bookings.map((b) => (
                <div key={b.id} className="booking-card">
                  <p>
                    <strong>Pickup:</strong> {b.pickup}
                  </p>
                  <p>
                    <strong>Drop:</strong> {b.drop}
                  </p>
                  <p>
                    <strong>Service:</strong> {b.service}
                  </p>
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(b.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
