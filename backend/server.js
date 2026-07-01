require("dns").setDefaultResultOrder("ipv4first");

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();
console.log("STEP 2: After connectDB");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

console.log("STEP 3: Before app.listen");
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});