const express = require("express");
const app = express();
const connectDB = require("./src/config/db");

const cookieParser = require("cookie-parser");
const cors = require("cors");
const dotenv = require("dotenv");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

dotenv.config({});

const cors_options = {
  origin: "http://localhost:5173",
  credentials: true,
};
app.use(cors(cors_options));

const userRoutes = require("./src/routes/userRoutes");
app.use("/api/auth", userRoutes);

const companyRoutes = require("./src/routes/companyRoutes");
app.use("/api/company", companyRoutes);

const jobRoutes = require("./src/routes/jobRoutes");
app.use("/api/job", jobRoutes);

const applicationRoutes = require("./src/routes/applicationRoutes");
app.use("/api/application", applicationRoutes);

app.listen(3000, () => {
  connectDB();
  console.log("server started at port 3000");
});
