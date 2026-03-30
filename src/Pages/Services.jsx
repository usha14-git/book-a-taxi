import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/about.css";

export default function Services() {
  return (
    <div className="page-container">
      <Navbar />
      <div className="main-content">
        <section className="about-section">
          <h1>Our Services</h1>

          <div style={{ marginTop: "30px" }}>
            <h3>City Rides</h3>
            <p>Quick and comfortable rides within the city.</p>

            <h3>Airport Transfers</h3>
            <p>Reliable pickup and drop services for airports.</p>

            <h3>Outstation Trips</h3>
            <p>Book taxis for long-distance travel with ease.</p>

            <h3>Corporate Travel</h3>
            <p>Efficient travel solutions for business professionals.</p>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
