const router = require("express").Router();
const authController = require("../controllers/auth.controller")

const authcontroller = new authController()

router.post("/register", authcontroller.register);
router.post("/login", authcontroller.login);


