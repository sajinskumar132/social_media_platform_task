import express from "express";
import userRouter from "./UserRoutes.js";
import feedRouter from "./FeedRoutes.js";

const rootRouter = express.Router();

rootRouter.use("/user",userRouter)
rootRouter.use("/feed",feedRouter)
export default rootRouter