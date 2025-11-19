const jwt = require("jsonwebtoken");
const Admin = require("../db/Admin/adminSchema");
const users = require("../db/User/userSchema");
const Hotels = require("../db/Admin/Hotel");
const Places = require("../db/Admin/Places");
const Restaurants = require("../db/Admin/Restaurant");
const bookings = require("../db/User/userBooking");
const Trip = require("../db/User/tripSchema");

const JWT_SECRET = "your-secret-key"; // In production, use environment variable

// Admin Login
const adminLogin = (req, resp) => {
  const { email, password } = req.body;
  Admin.findOne({ email: email }).then((user) => {
    if (user) {
      if (user.password === password) {
        const token = jwt.sign(
          { id: user._id, name: user.name, email: user.email, role: "admin" },
          JWT_SECRET,
          { expiresIn: "7d" }
        );
        return resp.json({
          Status: "Success",
          user: { id: user._id, name: user.name, email: user.email },
          token: token,
        });
      } else {
        resp.json("login fail");
      }
    } else {
      resp.json("no user");
    }
  });
};

// Admin Register
const adminSignup = (req, resp) => {
  const { name, email, password } = req.body;
  Admin.findOne({ email: email })
    .then((use) => {
      if (use) {
        resp.json("Already have an account");
      } else {
        Admin.create({ email: email, name: name, password: password })
          .then((result) => resp.json("  Account Created"))
          .catch((err) => resp.json(err));
      }
    })
    .catch((err) => resp.json("failed "));
};

// Get Users
const getUsers = (req, res) => {
  users
    .find()
    .then((user) => {
      res.status(200).json(user);
    })
    .catch(() => {
      res.sendStatus(500);
    });
};

// Delete User
const deleteUser = (req, res) => {
  const { id } = req.params;
  users
    .findByIdAndDelete(id)
    .then(() => {
      res.sendStatus(200);
    })
    .catch((error) => {
      res.status(500).json({ error: "Internal server error" });
    });
};

// Add Hotel
const addHotel = async (req, res) => {
  try {
    const newHotel = new Hotels(req.body);
    const savedHotel = await newHotel.save();
    res.status(201).json(savedHotel);
  } catch (error) {
    console.error("Error creating hotel:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get Hotels
const getHotels = (req, res) => {
  Hotels.find()
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching");
    });
};

// Delete Hotel
const deleteHotel = (req, res) => {
  const { id } = req.params;
  Hotels.findByIdAndDelete(id)
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching");
    });
};

// Update Hotel
const updateHotel = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedHotel = await Hotels.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updatedHotel);
  } catch (error) {
    console.error("Error updating hotel:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Add Restaurant
const addRestaurant = async (req, res) => {
  try {
    const newRestaurant = new Restaurants(req.body);
    const savedRestaurant = await newRestaurant.save();
    res.status(201).json(savedRestaurant);
  } catch (error) {
    console.error("Error creating restaurant:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get Restaurants
const getRestaurants = (req, res) => {
  Restaurants.find()
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching");
    });
};

// Delete Restaurant
const deleteRestaurant = (req, res) => {
  const { id } = req.params;
  Restaurants.findByIdAndDelete(id)
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching");
    });
};

// Update Restaurant
const updateRestaurant = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedRestaurant = await Restaurants.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedRestaurant);
  } catch (error) {
    console.error("Error updating restaurant:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Add Place
const addPlace = async (req, res) => {
  try {
    const newPlace = new Places(req.body);
    const savedPlace = await newPlace.save();
    res.status(201).json(savedPlace);
  } catch (error) {
    console.error("Error creating place:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get Places
const getPlaces = (req, res) => {
  Places.find()
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching");
    });
};

// Delete Place
const deletePlace = (req, res) => {
  const { id } = req.params;
  Places.findByIdAndDelete(id)
    .then((data) => {
      res.status(200).json(data);
    })
    .catch(() => {
      console.log("error in fetching");
    });
};

// Update Place
const updatePlace = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedPlace = await Places.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json(updatedPlace);
  } catch (error) {
    console.error("Error updating place:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get Bookings
const getBookings = async (req, res) => {
  try {
    const tasks = await bookings.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
};

// Get All Trips
const getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find().sort("createdAt");
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch trips" });
  }
};

module.exports = {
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
};
