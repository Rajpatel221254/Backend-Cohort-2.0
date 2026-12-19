const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../services/generateToken");
const jwt = require("jsonwebtoken");

async function registerController(req, res) {
  try {
    const { name, email, password } = req.body;

    const isUserExist = await userModel.findOne({
      email,
    });

    if (isUserExist) {
      return res.status(409).json({
        message: "User with this email already exist",
      });
    }

    const hashpass = bcrypt.hashSync(password, 10);

    const newUser = await userModel.create({
      name,
      email,
      password: hashpass,
    });

    const accessToken = generateAccessToken(newUser._id);
    const refreshToken = generateRefreshToken(newUser._id);

    newUser.refreshToken = refreshToken;
    await newUser.save();

    res.cookie("accessToken", accessToken, {
      secure: false,
      maxAge: 60 * 60 * 1000,
      httpOnly: true,
    });

    res.cookie("refreshToken", refreshToken, {
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    res.status(201).json({
      message: "User registered successfully",
      newUser,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error,
    });
  }
}

async function loginController(req, res) {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({
      email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(409).json({
        message: "Email or Password does not match",
      });
    }

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("accessToken", accessToken, {
      secure: false,
      maxAge: 60 * 60 * 1000,
      httpOnly: true,
    });

    res.cookie("refreshToken", refreshToken, {
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    res.status(201).json({
      message: "User login successfully",
      user,
      accessToken,
      refreshToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

async function generateAccessTokenController(req, res) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(409).json({
        message: "Unauthorized access",
      });
    }

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);

    if (!decoded) {
      return res.status(409).json({
        message: "Unauthorized access",
      });
    }

    const user = await userModel.findById(decoded.id);

    if (refreshToken !== user.refreshToken) {
      return res.status(409).json({
        message: "Unauthorized access",
      });
    }

    const accessToken = generateAccessToken(user._id);

    res.cookie("accessToken", accessToken, {
      secure: false,
      maxAge: 60 * 60 * 1000,
      httpOnly: true,
    });

    res.status(200).json({
      message: "accessToken generated",
      accessToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

async function getMeController(req, res) {
  try {
    res.status(200).json({
      message: "User fetch successfully",
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

module.exports = {
  registerController,
  loginController,
  generateAccessTokenController,
  getMeController
};
