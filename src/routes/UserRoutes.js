
import express from "express";
import { createNewUser, getUserDetailsById, userLogin } from "../controllers/user_controller/userController.js";
import AuthMiddleware from "../middlewares/AuthMiddleware.js";


const userRouter = express.Router();

userRouter.get("/user_details",AuthMiddleware, getUserDetailsById);

userRouter.post("/user_login", userLogin);
userRouter.post("/create_new_user",createNewUser);

export default userRouter