import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <Hero />
      </main>

      <Footer />
    </div>
  );
}
