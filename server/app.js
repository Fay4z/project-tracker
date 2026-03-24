const morgan = require("morgan");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

connectDB();

dotenv.config();
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("working super");
});

app.listen(process.env.PORT, () => {
  console.log(`app is started and running at port ${process.env.PORT}`);
});
