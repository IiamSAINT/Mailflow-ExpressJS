require("dotenv").config();

const express = require("express");
const app = express();

const authRoutes = require("./routes/auth");
const transactionRoutes = require("./routes/transaction");

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/transaction", transactionRoutes);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});