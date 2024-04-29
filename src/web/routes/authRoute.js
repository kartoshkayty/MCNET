const { login } = require("../controllers/authController");
const router = require("express").Router();

router.get("/auth/login", login);

module.exports = router;
