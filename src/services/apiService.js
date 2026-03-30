import axios from "axios";

const BASE_URL = "http://localhost:5000";

const api = axios.create({
  baseURL: "http://localhost:5000",
});

// SIGNUP
export async function signupUser(userData) {
  const res = api.post("/users", userData);
  // const res = await axios.post(`${BASE_URL}/users`, userData);
  return res.data;
}

// GET ALL USERS
export async function getUsers() {
  const res = api.get("/users");
  // const res = await axios.get(`${BASE_URL}/users`);
  return res.data;
}

// LOGIN (custom logic)

export async function loginUser(formData) {
  const res = await axios.get(`${BASE_URL}/users?email=${formData.email}`);
  const user = res.data[0]; // email is unique
  if (!user || user.password !== formData.password) {
    throw new Error("Invalid email or password");
  }
  sessionStorage.setItem("user", JSON.stringify(user));
  return user;
}

export async function createBooking(bookingData) {
  const res = await axios.post("http://localhost:5000/bookings", bookingData);
  return res.data;
}

export async function getUserBookings(userId) {
  try {
    const res = await axios.get(
      `http://localhost:5000/bookings?userId=${userId}`
    );

    return res.data;
  } catch (error) {
    console.error("Error fetching bookings:", error);

    throw new Error(
      error.response?.data?.message || "Failed to fetch bookings"
    );
  }
}
