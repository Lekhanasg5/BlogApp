const express = require("express");
const User = require("../models/User");

const router = express.Router();


// REGISTER
router.post("/register", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.send("User Already Exists");
    }

    const user = new User({
      name,
      email,
      password
    });

    await user.save();

    res.send("User Registered Successfully");

  } catch (error) {
    res.send("Error");
  }
});


// LOGIN
router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.send("User Not Found");
    }

    if (user.password !== password) {
      return res.send("Wrong Password");
    }

    res.send("Login Successful");

  } catch (error) {
    res.send("Login Failed");
  }
});

module.exports = router;