const dotenv = require("dotenv");
dotenv.config({quiet: true});
const mongoose = require("mongoose");
const app =require("./app");

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT, () => {
      console.log("Server is running on port 5000");
    });
  })
  .catch((err) => console.error("Connection error:", err));
