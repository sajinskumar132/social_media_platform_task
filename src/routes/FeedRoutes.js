
import express from "express";
import AuthMiddleware from "../middlewares/AuthMiddleware.js";
import { addfeedComment, createNewFeed,deleteFeed,deletefeedComment,feedLikes, getAllFeeds, getFeedById, getfeedComment, updateFeed } from "../controllers/feed_controller/feedController.js";
import multer from "multer";
import path from "path";
// Multer file storage config
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });
const feedRouter = express.Router();
feedRouter.get("/:post_id/get_feed_by_id",AuthMiddleware,getFeedById);



feedRouter.post("/get_feeds",AuthMiddleware,getAllFeeds);
feedRouter.post("/create_new_feed",AuthMiddleware,upload.single('attachment'),createNewFeed);

feedRouter.put("/:post_id/update_feed",AuthMiddleware,upload.single('attachment'),updateFeed);

feedRouter.post("/feed_like",AuthMiddleware,feedLikes);
feedRouter.post("/add_feed_comment",AuthMiddleware,addfeedComment);
feedRouter.post("/get_feed_comment",AuthMiddleware,getfeedComment);

//deleteFeed
feedRouter.delete("/:post_id/deleteFeed",AuthMiddleware,deleteFeed);
feedRouter.delete("/:comment_id/delete_feed_comment",AuthMiddleware,deletefeedComment);

export default feedRouter