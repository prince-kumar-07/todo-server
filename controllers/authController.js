const User = require("../modles/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not registered",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    const populatedUser = await User.findById(user._id)
      // .populate({
      //   path: "todos",
      //   options: { sort: { createdAt: -1 } }
      // })
      .select("-password -__v");

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 2 * 60 * 60 * 1000, // 2 hours
    });

    res.status(200).json({
      success: true,
      user: populatedUser,
      token,
      message: "Login successful",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};;

exports.signup = async (req, res) => {

   const {email, phone, password } = req.body;
   const  name = req.body.fullName;
  //  console.log({ name, email, phone, password })


  try {
   

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email",
      });
    }

  
    const imageUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${name}`;

    console.log("Generated Image:", imageUrl); // check this in terminal

    const user = await User.create({
      name,
      email,
      phone,
      password,
      profileImage: imageUrl,
    });

    user.password = undefined;

    res.status(201).json({
      success: true,
      user,
      message: "User registered successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};