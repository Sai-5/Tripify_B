const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  pickup: { type: String, required: true },
  destination: { type: String, required: true },
  plans: [
    {
      hotelName: String,
      address: String,
      description: String,
      image: String,
      BookingDate: Date,
      reservationTime: String,
      rooms: Number,
      totalamount: Number,
      name: String,
      email: String,
      phno: String,
      checkIn: String,
      price: String,
      userName: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Trip", tripSchema);
