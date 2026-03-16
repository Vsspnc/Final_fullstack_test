require("dotenv").config();


const express = require("express");
const app = express();
const port = process.env.PORT;

app.get("/", (req, res) => {
  res.send("Hello World! Visitsak is here.");
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
