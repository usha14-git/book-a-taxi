import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/about.css";

export default function About() {
  return (
    <div className="page-container">
      <Navbar />

      <section className="main-content">
        <div className="about-content">
          <h1>About Book_A_Taxi</h1>

          <div className="about-divider"></div>

          <p>
            <strong>Book_A_Taxi</strong> is committed to providing fast, safe,
            and affordable transportation services. Our platform allows
            customers to easily book taxis anytime and anywhere.
          </p>

          <p>
            Our mission is to simplify urban travel by connecting riders with
            professional drivers through a reliable booking platform.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
