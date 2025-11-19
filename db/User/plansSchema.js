const mongoose = require("mongoose");

const planschema = new mongoose.Schema({
  name: String,
  email: String,
  phno: String,
  rooms: Number,
  totalamount: Number,
  hotelName: String,
  image: String,
  address: String,
  description: String,
  checkIn: String,
  reservationTime: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  userName: String,
  BookingDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("plans", planschema);
