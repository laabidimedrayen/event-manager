const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3001;

// Middleware - order matters!
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let events = [];
let id = 1;

// Logging middleware for debugging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get("/api/events", (req, res) => {
  res.json({ success: true, data: events, count: events.length });
});

app.get("/api/events/:id", (req, res) => {
  const event = events.find(e => e.id == req.params.id);
  if (!event) return res.status(404).json({ success: false, message: "Non trouve" });
  res.json({ success: true, data: event });
});

app.post("/api/events", (req, res) => {
  console.log("POST /api/events - Body:", req.body);
  try {
    const event = { id: id++, ...req.body, createdAt: new Date() };
    events.push(event);
    console.log("Event created:", event);
    res.status(201).json({ success: true, message: "Cree", data: event });
  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.put("/api/events/:id", (req, res) => {
  const index = events.findIndex(e => e.id == req.params.id);
  if (index === -1) return res.status(404).json({ success: false });
  events[index] = { ...events[index], ...req.body };
  res.json({ success: true, data: events[index] });
});

app.delete("/api/events/:id", (req, res) => {
  const index = events.findIndex(e => e.id == req.params.id);
  if (index === -1) return res.status(404).json({ success: false });
  events.splice(index, 1);
  res.json({ success: true, message: "Supprime" });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "Events Service" });
});

app.listen(PORT, () => {
  console.log("Events Service sur http://localhost:" + PORT);
});
