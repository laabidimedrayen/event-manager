const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3005;

// Middleware
app.use(cors());
app.use(express.json());

console.log("Starting minimal test server...");

app.post("/test", (req, res) => {
    console.log("POST /test received!");
    console.log("Body:", req.body);
    res.json({ success: true, message: "It works!", data: req.body });
});

app.get("/test", (req, res) => {
    res.json({ success: true, message: "GET works!" });
});

app.listen(PORT, () => {
    console.log(`Minimal test server on http://localhost:${PORT}`);
    console.log("Try: POST http://localhost:3005/test");
});
