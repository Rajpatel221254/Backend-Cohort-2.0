const express = require('express');
const { authUser } = require('../middlewares/auth.middleware');
const { generateAccessTokenController } = require('../controllers/home.controller');
const homeController = require('../controllers/home.controller');

const homeRouter = express.Router()

homeRouter.get('/',authUser,homeController)

module.exports = homeRouter