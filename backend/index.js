require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const port = process.env.PORT || 5000; //This for local test. Comment = production

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(bodyParser.json());
app.use(cookieParser());

// MongoDB Connection
const { connectMongoDB } = require("./database-config/mongo-config");
connectMongoDB();
// Routes
app.get("/", (req, res) => {
  res.send("API is up and running!");
});

//1. User Routes
const authRoute = require("./routes/authRoute");
app.use("/auth", authRoute);

//2. Admin Route
const adminRoute = require("./routes/adminRoute");
app.use("/token", adminRoute);

//3. Medicine Route
const medicineRoute = require("./routes/medicineRoute");
app.use("/medicine", medicineRoute);

//4. Treatment Route
const treatmentRoute = require("./routes/treatmentRoute");
app.use("/treatment", treatmentRoute);

//5. User Data
const userRoute = require("./routes/userRoute");
app.use("/user", userRoute);

//This for local test. Comment = production
app.listen(port, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${port}`);
});

//This for production
// export default app;
