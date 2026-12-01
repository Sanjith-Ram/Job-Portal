const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./src/config/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// const cors_options = {
//   origin: "http://localhost:5173",
//   credentials: true,
// };
// app.use(cors(cors_options));

const allowedOrigins = [
  "http://localhost:5173",
  process.env.FRONTEND_URL,
].filter(Boolean);

const cors_options = {
  origin: allowedOrigins,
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

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   connectDB();
//   console.log(`server started at port ${PORT}`);
// });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server started on port ${PORT}`);
});