const express = require("express");
const User = require("../models/User");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "SecretKey123";

router.post("/createuser", async (req, res) => {
  try {
    let user = await User.findOne({email: req.body.email});
    if (user) {
      return res
        .status(400)
        .json({error: "user with this email already exist"});
    }
    const salt = await bcrypt.genSalt(10);
    const secPassword = await bcrypt.hash(req.body.password, salt);

    user = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: secPassword,
    });
    //generating token for authorization
    const data = {
      user: {
        id: user.id,
      },
    };

    const authToken = jwt.sign(data, JWT_SECRET);

    //sending token to user
    res.json({authToken});
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internet Server issue");
  }
});

//login user routes

router.post("/login", async (req, res) => {
  const {email, password} = req.body;

  try {
    let user = await User.findOne({email});
    if (!user) {
      return res
        .status(400)
        .json({error: "please try with correct credentials"});
    }
    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      return res
        .status(400)
        .json({error: "please try with correct credential"});
    }
    //all crenditial are correct then send token
    const data = {
      user: {
        id: user.id,
      },
    };
    const authToken = jwt.sign(data, JWT_SECRET);
    res.json({authToken});
  } catch (error) {
    console.error(error.message)
    res.status(500).send("Internet server error")
  }
});

module.exports=router