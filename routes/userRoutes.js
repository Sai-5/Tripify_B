const express = require("express");
const router = express.Router();
const {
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
} = require("../controllers/userController");

// User auth routes
router.post("/ulogin", userLogin);
router.post("/usignup", userSignup);

// Booking and Plan routes
router.get("/getbookings/:userId", getBookingsByUser);
router.get("/getplans/:userId", getPlansByUser);
router.post("/userplan", createUserPlan);
router.post("/userbooking", createUserBooking);

// Item details routes
router.get("/hotel/:id", getHotelById);
router.get("/restaurant/:id", getRestaurantById);
router.get("/place/:id", getPlaceById);

// Trip routes
router.post("/createtrip", createTrip);
router.get("/gettrip/:userId", getTripsByUser);
router.delete("/deleteplan/:id", deletePlan);
router.delete("/deletetrip/:id", deleteTrip);

// Review routes
router.get("/reviews", getReviews);
router.post("/addreview", addReview);

// Location routes
router.post("/savelocation", saveLocation);
router.get("/getlocation/:userId", getLocationByUser);

module.exports = router;
