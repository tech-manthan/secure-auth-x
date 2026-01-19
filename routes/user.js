import express from "express";
import {
  adminController,
  loginUser,
  logutUser,
  myProfile,
  refreshCSRF,
  refreshToken,
  registerUser,
  verifyOtp,
  verifyUser,
} from "../controllers/user.js";
import { authenticate } from "../middlewares/authenticate.js";
import { verifyCSRFToken } from "../utils/csrfHelpers.js";
import { authorizedAdmin } from "../middlewares/authorize.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify/:token", verifyUser);
router.post("/login", loginUser);
router.post("/verify", verifyOtp);
router.get("/me", authenticate, myProfile);
router.post("/refresh", refreshToken);
router.post("/logout", authenticate, verifyCSRFToken, logutUser);
router.post("/refresh-csrf", authenticate, refreshCSRF);
router.get("/admin", authenticate, authorizedAdmin, adminController);

export default router;
