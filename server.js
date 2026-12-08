const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("."));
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

app.listen(3000, () => {
  console.log("EDITOR CLOUDS running at http://localhost:3000");
});