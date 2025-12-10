const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3002;

app.use(cors());
app.use(bodyParser.json());

const notifications = new Map();

app.post("/api/notify/email", (req, res) => {
  const { to, subject, message, eventId } = req.body;
  if (!to || !subject || !message) {
    return res.status(400).json({ success: false, error: "Parametres manquants" });
  }
  const id = "notif_" + Date.now();
  console.log("Email envoye a " + to);
  notifications.set(id, { id, type: "email", to, subject, status: "sent", eventId, timestamp: new Date() });
  res.status(202).json({ success: true, notificationId: id });
});

app.post("/api/notify/sms", (req, res) => {
  const { phone, message } = req.body;
  if (!phone || !message) {
    return res.status(400).json({ success: false, error: "Parametres manquants" });
  }
  const id = "sms_" + Date.now();
  console.log("SMS envoye a " + phone);
  notifications.set(id, { id, type: "sms", phone, message, status: "sent", timestamp: new Date() });
  res.status(200).json({ success: true, notificationId: id });
});

app.get("/api/notify/status/:id", (req, res) => {
  const notif = notifications.get(req.params.id);
  if (!notif) return res.status(404).json({ success: false });
  res.json({ success: true, data: notif });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "Notifications" });
});

app.listen(PORT, () => {
  console.log("Notifications Service sur http://localhost:" + PORT);
});
