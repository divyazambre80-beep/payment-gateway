const express = require("express");
const Razorpay = require("razorpay");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const razorpay = new Razorpay({
  key_id: "YOUR_RAZORPAY_KEY_ID",   // replace with your Razorpay Key ID
  key_secret: "YOUR_RAZORPAY_SECRET" // replace with your Razorpay Secret
});

app.post("/order", async (req, res) => {
  try {
    const options = {
      amount: 50000,  // amount in paise = ₹500
      currency: "INR",
      receipt: "receipt#1",
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).send(error);
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});