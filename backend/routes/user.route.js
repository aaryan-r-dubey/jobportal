import express from "express";
import isAuthenticated from "../middlewares/isauthenticted";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/profile/update").put(isAuthenticated,updateProfile);

