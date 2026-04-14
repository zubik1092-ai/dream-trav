const API = "http://localhost:5000";

// Signup
document.getElementById("signupForm")?.addEventListener("submit", async e => {
  e.preventDefault();

  await fetch(API + "/signup", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  });

  alert("Signup Successful");
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", async e => {
  e.preventDefault();

  await fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  });

  alert("Login Successful");
});

// Booking
document.getElementById("bookingForm")?.addEventListener("submit", async e => {
  e.preventDefault();

  await fetch(API + "/book", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      destination: document.getElementById("destination").value,
      date: document.getElementById("date").value
    })
  });

  alert("Booking Successful");
});

// Admin - View bookings
async function getBookings() {
  const res = await fetch(API + "/bookings");
  const data = await res.json();

  const list = document.getElementById("data");
  list.innerHTML = "";

  data.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item.destination + " - " + item.date;
    list.appendChild(li);
  });
}