const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Messenger Group Bot is Running!");
});

app.get("/status", (req, res) => {
  res.json({
    status: "Online",
    bot: "Messenger Group Chat Bot"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Bot server is running on port " + PORT);
});
