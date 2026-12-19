async function homeController(req, res) {
  res.json({
    message: "User is logged in",
  });
}

module.exports = homeController;
