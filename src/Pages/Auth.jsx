import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { signupUser, loginUser } from "../services/apiService";
import "../styles/auth.css";

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);
  const [msg, setMsg] = useState(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      if (isSignup) {
        await signupUser(formData);
        setMsg("SignUp Successful");
        alert("Signup successful!");
        setIsSignup(false);
      } else {
        await loginUser(formData);
        setMsg("login Successful");
        navigate("/bookride");
      }
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="page-container">
      <Navbar />

      <main className="main-content">
        <section className="auth-section">
          <h1>{isSignup ? "Create Account" : "Login"}</h1>

          <form className="auth-form" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
          </form>

          <p className="auth-toggle">
            {isSignup ? "Already have an account?" : "New user?"}

            <span onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? " Login" : " Sign up"}
            </span>
          </p>
        </section>
      </main>
      <p>{msg}</p>
      <Footer />
    </div>
  );
}
