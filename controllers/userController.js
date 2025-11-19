const jwt = require("jsonwebtoken");
const users = require("../db/User/userSchema");
const bookings = require("../db/User/userBooking");
const plans = require("../db/User/plansSchema");
const Trip = require("../db/User/tripSchema");
const Review = require("../db/User/reviewSchema");
const Location = require("../db/User/locationSchema");
const Hotels = require("../db/Admin/Hotel");
const Restaurants = require("../db/Admin/Restaurant");
const Places = require("../db/Admin/Places");

const JWT_SECRET = "your-secret-key"; // In production, use environment variable

// Helper function to parse date strings in DD/MM/YYYY format
function parseDate(dateString) {
  if (!dateString) return new Date();
  if (dateString instanceof Date) return dateString;
  const parts = dateString.split("/");
  if (parts.length === 3) {
    const day = parseInt(parts[0]);
    const month = parseInt(parts[1]) - 1; // months are 0-based
    const year = parseInt(parts[2]);
    return new Date(year, month, day);
  }
  return new Date(dateString);
}

// User Login
const userLogin = (req, res) => {
  const { email, password } = req.body;
  users.findOne({ email: email }).then((user) => {
    if (user) {
      if (user.password === password) {
        const token = jwt.sign(
          { id: user._id, name: user.name, email: user.email, role: "user" },
          JWT_SECRET,
          { expiresIn: "7d" }
        );
        return res.json({
          Status: "Success",
          user: { id: user._id, name: user.name, email: user.email },
          token: token,
        });
      } else {
        res.json("Invalid Password");
      }
    } else {
      res.json("User not found");
    }
  });
};

// User Signup
const userSignup = (req, resp) => {
  const { name, email, password } = req.body;
  users
    .findOne({ email: email })
    .then((use) => {
      if (use) {
        resp.json("Already have an account");
      } else {
        users
          .create({ email: email, name: name, password: password })
          .then((result) => resp.json("  Account Created"))
          .catch((err) => resp.json(err));
      }
    })
    .catch((err) => resp.json("failed "));
};

// Get Bookings by User ID
const getBookingsByUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const tasks = await bookings.find({ userId }).sort("position");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
};

// Get Plans by User ID
const getPlansByUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const tasks = await plans.find({ userId }).sort("position");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
};

// Create User Plan
const createUserPlan = async (req, res) => {
  const {
    hotelName,
    description,
    price,
    name,
    email,
    phno,
    address,
    image,
    totalamount,
    BookingDate,
    userId,
    userName,
    rooms,
    checkIn,
    reservationTime,
  } = req.body;
  try {
    const order = new plans({
      hotelName,
      description,
      price,
      name,
      email,
      phno,
      address,
      image,
      totalamount: Number(totalamount),
      BookingDate: BookingDate ? parseDate(BookingDate) : new Date(),
      userId,
      userName,
      rooms,
      checkIn,
      reservationTime,
    });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: "Failed to create plan" });
  }
};

// Create User Booking
const createUserBooking = async (req, res) => {
  const {
    hotelName,
    description,
    prices,
    name,
    email,
    phno,
    address,
    image,
    totalamount,
    BookingDate,
    userId,
    userName,
    rooms,
    checkIn,
    reservationTime,
  } = req.body;
  try {
    const order = new bookings({
      hotelName,
      description,
      prices,
      name,
      email,
      phno,
      address,
      image,
      totalamount: Number(totalamount),
      BookingDate: BookingDate ? parseDate(BookingDate) : new Date(),
      userId,
      userName,
      rooms,
      checkIn,
      reservationTime,
    });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: "Failed to create booking" });
  }
};

// Get Hotel by ID
const getHotelById = async (req, res) => {
  const id = req.params.id;
  try {
    const item = await Hotels.findById({ _id: id });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Restaurant by ID
const getRestaurantById = async (req, res) => {
  const id = req.params.id;
  try {
    const item = await Restaurants.findById({ _id: id });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Place by ID
const getPlaceById = async (req, res) => {
  const id = req.params.id;
  try {
    const item = await Places.findById({ _id: id });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create Trip
const createTrip = async (req, res) => {
  const { userId, plans: planData, pickup, destination } = req.body;
  try {
    // Filter plans to only include fields defined in tripSchema
    const filteredPlans = planData.map((plan) => ({
      hotelName: plan.hotelName,
      address: plan.address,
      description: plan.description,
      image: plan.image,
      BookingDate: parseDate(plan.BookingDate),
      reservationTime: plan.reservationTime,
      rooms: plan.rooms,
      totalamount: Number(plan.totalamount),
      name: plan.name,
      email: plan.email,
      phno: plan.phno,
      checkIn: plan.checkIn,
      prices: plan.prices,
      userName: plan.userName,
    }));
    const trip = new Trip({
      userId,
      pickup,
      destination,
      plans: filteredPlans,
    });
    await trip.save();
    // Delete all plans for the user after creating the trip
    await plans.deleteMany({ userId });
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json({ error: "Failed to create trip" });
  }
};

// Get Trips by User ID
const getTripsByUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const trips = await Trip.find({ userId }).sort("createdAt");
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch trips" });
  }
};

// Delete Plan
const deletePlan = async (req, res) => {
  const { id } = req.params;
  try {
    await plans.findByIdAndDelete(id);
    res.status(200).json({ message: "Plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete plan" });
  }
};

// Delete Trip
const deleteTrip = async (req, res) => {
  const { id } = req.params;
  try {
    await Trip.findByIdAndDelete(id);
    res.status(200).json({ message: "Trip deleted successfully" });
  } catch (error) {
    console.error("Error deleting trip:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get Reviews
const getReviews = (req, res) => {
  Review.find()
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching reviews");
    });
};

// Add Review
const addReview = async (req, res) => {
  try {
    const newReview = new Review(req.body);
    const savedReview = await newReview.save();
    res.status(201).json(savedReview);
  } catch (error) {
    console.error("Error creating review:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Save Location
const saveLocation = async (req, res) => {
  const { userId, pickup, destination } = req.body;
  try {
    const location = new Location({
      userId,
      pickup,
      destination,
    });
    await location.save();
    res.status(201).json(location);
  } catch (error) {
    console.error("Error saving location:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get Location by User ID
const getLocationByUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const location = await Location.findOne({ userId });
    res.json(location);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch location" });
  }
};

module.exports = {
  userLogin,
  userSignup,
  getBookingsByUser,
  getPlansByUser,
  createUserPlan,
  createUserBooking,
  getHotelById,
  getRestaurantById,
  getPlaceById,
  createTrip,
  getTripsByUser,
  deletePlan,
  deleteTrip,
  getReviews,
  addReview,
  saveLocation,
  getLocationByUser,
};
