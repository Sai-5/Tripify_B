const express = require("express");
const router = express.Router();
const {
  adminLogin,
  adminSignup,
  getUsers,
  deleteUser,
  addHotel,
  getHotels,
  deleteHotel,
  updateHotel,
  addRestaurant,
  getRestaurants,
  deleteRestaurant,
  updateRestaurant,
  addPlace,
  getPlaces,
  deletePlace,
  updatePlace,
  getBookings,
  getAllTrips,
} = require("../controllers/adminController");

// Admin routes
router.post("/alogin", adminLogin);
router.post("/asignup", adminSignup);
router.get("/users", getUsers);
router.delete("/userdelete/:id", deleteUser);

// Hotel routes
router.post("/addhotel", addHotel);
router.get("/hotels", getHotels);
router.delete("/deletehotel/:id", deleteHotel);
router.put("/updatehotel/:id", updateHotel);

// Restaurant routes
router.post("/addrestaurant", addRestaurant);
router.get("/restaurants", getRestaurants);
router.delete("/deleterestaurant/:id", deleteRestaurant);
router.put("/updaterestaurant/:id", updateRestaurant);

// Place routes
router.post("/addplace", addPlace);
router.get("/places", getPlaces);
router.delete("/deleteplace/:id", deletePlace);
router.put("/updateplace/:id", updatePlace);

// Booking and Trip routes
router.get("/bookings", getBookings);
router.get("/alltrips", getAllTrips);

module.exports = router;
