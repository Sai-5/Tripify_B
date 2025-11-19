const express = require("express");
const cors = require("cors");
const connectDB = require("./db/config");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["POST", "GET", "DELETE", "PUT"],
    credentials: true,
  })
);

// Routes
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/", adminRoutes);
app.use("/", userRoutes);

app.listen(7000, () => {
  console.log("listening at 7000");
});
