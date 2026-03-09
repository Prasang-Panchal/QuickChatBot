import express from "express";
import {
  checkAuth,
  login,
  signup,
  updateProifle,
} from "../controllers/userController.js";
import { protectRoute } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.put("/update-profile", protectRoute, updateProifle);
userRouter.get("/check", protectRoute, checkAuth);

export default userRouter;
