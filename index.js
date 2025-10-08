require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const authRoute = require("./Routes/AuthRoute"); // 👈 ADD THIS

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors({ credentials: true, origin: "http://localhost:3000" })); // ✅ Allow cookies from React
app.use(bodyParser.json());
app.use(cookieParser()); // ✅ Cookie parsing for tokens

// ----------------- AUTH ROUTES -----------------
app.use("/api/auth", authRoute); // 👈 Register Authentication Routes
// ----------------------------------------------


app.get("/allHoldings", async (req, res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

app.post("/newOrder", async (req, res) => {
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode,
    });

    newOrder.save();
    res.send("Order saved!");
});

app.listen(PORT, () => {
    console.log("App started!");
    mongoose.connect(uri);
    console.log("DB started!");
});
