import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/bookride.css";
import { createBooking } from "../services/apiService";

export default function BookRide() {
  const [error, setError] = useState();
  const [formData, setFormData] = useState({
    pickup: "",
    drop: "",
    service: "city",
    date: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      // ✅ get logged-in user
      const user = JSON.parse(sessionStorage.getItem("user"));

      // if (!user) {
      //   alert("Please login first");
      //   setError(`error:Please login first: ${error}  `);
      //   return;
      // }

      // ✅ prepare booking object
      const bookingData = {
        userId: user.id,
        pickup: formData.pickup,
        drop: formData.drop,
        service: formData.service,
        date: formData.date,
      };

      // ✅ save booking
      await createBooking(bookingData);

      alert("Ride booked successfully!");

      // optional: reset form
      setFormData({
        pickup: "",
        drop: "",
        service: "city",
        date: "",
      });
    } catch (error) {
      alert(error.message || "Booking failed");
    }
  }

  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <section className="booking-section">
          <h1>Book a Ride</h1>

          <form className="booking-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="pickup"
              placeholder="Pickup Location"
              value={formData.pickup}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="drop"
              placeholder="Drop Location"
              value={formData.drop}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
            >
              <option value="city">City Ride</option>
              <option value="airport">Airport Transfer</option>
              <option value="outstation">Outstation Trip</option>
              <option value="corporate">Corporate Travel</option>
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <button type="submit">Book Ride</button>
          </form>
        </section>
      </main>

      <Footer />
    </div>
  );
}
