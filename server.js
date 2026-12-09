
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/api/create-server", (req, res) => {
  const { name, username, version, software } = req.body;

  if (!name || !username || !version || !software) {
    return res.status(400).json({
      message: "Please fill in all fields!"
    });
  }

  console.log("New server request:", req.body);

  res.json({
    message: "Server request received! Real hosting is not connected yet."
  });
});

app.get("/api/status", (req, res) => {
  res.json({
    name: "EDITOR CLOUDS",
    status: "Backend connected!"
  });
});

app.listen(PORT, () => {
  console.log("EDITOR CLOUDS running on port " + PORT);
});
