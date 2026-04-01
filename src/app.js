const express = require("express");

const app = express();

app.listen(7777, () => {
  console.log("PORT IS RUNNING ON SERVER 7777");
});

app.use("/", (req, res, next) => {
  console.log("This is the middleware");
  next();
});

app.use((req, res) => {
  res.send("Hello World from Express");
});
