const express = require("express");
const {
  registerController,
  loginController,
  generateAccessTokenController,
  getMeController,
} = require("../controllers/auth.controller");
const { authUser } = require("../middlewares/auth.middleware");

const authRouter = express.Router();

authRouter.post("/register", registerController);

authRouter.post("/login", loginController);

authRouter.get("/generateAccessToken", generateAccessTokenController);

authRouter.get("/getme", authUser, getMeController);

module.exports = authRouter;
