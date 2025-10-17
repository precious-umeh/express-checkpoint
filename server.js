// server.js
const express = require("express");
const path = require("path");

const app = express();

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (like CSS)
app.use(express.static(path.join(__dirname, "public")));

// -------------------------
// Custom middleware: working hours only
// -------------------------
const workingHoursMiddleware = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ... 6 = Saturday
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5; // Mon–Fri
  const isWorkingHour = hour >= 9 && hour < 17; // 9am–5pm

  if (isWeekday && isWorkingHour) {
    next(); // allow access
  } else {
    res.send(
      "<h1>Sorry! Our website is only available during working hours (Mon–Fri, 9–17).</h1>"
    );
  }
};

app.use(workingHoursMiddleware);

// -------------------------
// Routes
// -------------------------
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// -------------------------
const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
