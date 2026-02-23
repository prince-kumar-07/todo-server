require("dotenv").config();
const cookieParser = require("cookie-parser")
const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routes/todo");
const dbConnect = require("./config/database");
const PORT = process.env.PORT || 4000;



const app = express();

app.use(cookieParser());


app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (
        origin.includes("netlify.app") ||
        origin === "http://localhost:5173"
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());


app.use("/api/v1", todoRoutes);


dbConnect();

app.listen(PORT, () => {
  console.log(`Server started successfully at ${PORT}`);
});

app.get("/", (req, res) => {
  res.send(`<h1>This is Homepage baby</h1>`);
});