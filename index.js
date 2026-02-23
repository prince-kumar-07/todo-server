require("dotenv").config();
const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routes/todo");
const dbConnect = require("./config/database");

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cookieParser());

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://todo-app-princekumar.netlify.app",
  "https://699c5de66c04038824fa1ef2--todo-app-princekumar.netlify.app"
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
};

app.use(cors(corsOptions));
app.options("*", cors(corsOptions)); 

app.use(express.json());

app.use("/api/v1", todoRoutes);

dbConnect();

app.get("/", (req, res) => {
  res.send(`<h1>This is Homepage baby</h1>`);
});

app.listen(PORT, () => {
  console.log(`Server started successfully at ${PORT}`);
});