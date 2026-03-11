const express = require("express");

const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const cartRoutes = require("./routes/cartRoutes");

const authRoutes = require("./routes/authRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/products",productRoutes);

app.use("/cart",cartRoutes);

app.use("/",authRoutes);

const PORT = 5000;

app.listen(PORT,()=>{

console.log(`Server running on port ${PORT}`);

});