const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const SERVICES = {
  events: "http://localhost:3001",
  notifications: "http://localhost:3002"
};

app.use("/api/events", createProxyMiddleware({
  target: SERVICES.events,
  changeOrigin: true,
  onError: (err, req, res) => {
    res.status(503).json({ success: false, error: "Service indisponible" });
  }
}));

app.use("/api/notify", createProxyMiddleware({
  target: SERVICES.notifications,
  changeOrigin: true,
  onError: (err, req, res) => {
    res.status(503).json({ success: false, error: "Service indisponible" });
  }
}));

app.post("/api/register", async (req, res) => {
  try {
    const { eventId, name, email, phone } = req.body;
    const eventResponse = await axios.get(SERVICES.events + "/api/events/" + eventId);
    const event = eventResponse.data.data;
    const registrationId = Math.floor(Math.random() * 10000);
    
    await axios.post(SERVICES.notifications + "/api/notify/email", {
      to: email,
      subject: "Confirmation - " + event.title,
      message: "Bonjour " + name + ", inscription confirmee!",
      eventId
    }).catch(() => {});
    
    res.status(201).json({
      success: true,
      message: "Inscription reussie",
      data: { registrationId, event, participant: { name, email } }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get("/health", async (req, res) => {
  const health = { gateway: "OK", services: {} };
  for (const [name, url] of Object.entries(SERVICES)) {
    try {
      await axios.get(url + "/health", { timeout: 2000 });
      health.services[name] = "OK";
    } catch (error) {
      health.services[name] = "DOWN";
    }
  }
  res.json(health);
});

app.get("/", (req, res) => {
  res.json({
    service: "API Gateway SOA",
    endpoints: {
      events: "/api/events",
      notifications: "/api/notify",
      registration: "/api/register",
      health: "/health"
    }
  });
});

app.listen(PORT, () => {
  console.log("API GATEWAY sur http://localhost:" + PORT);
});
