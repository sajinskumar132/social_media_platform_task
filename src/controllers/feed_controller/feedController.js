import { DatabaseConnection } from "../../connections/databaseConnection.js";
import {
  commentDeleteSchema,
  commentSchema,
  feedSchema,
  feedUpdateSchema,
  likeSchema,
} from "./FeedValidationSchema.js";

export const getAllFeeds = async (req, res) => {
  try {
    const { id } = req.user;
    DatabaseConnection.DB.query(
      "CALL get_all_feeds(?)",
      [id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res
          .status(200)
          .json({ message: "Successfully get feeds.", data: results[0] });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const getFeedById = async (req, res) => {
  try {
    const { post_id } = req.params;
    const { error } = likeSchema.validate({
      post_id,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL get_post_by_id(?)",
      [post_id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res
          .status(200)
          .json({ message: "Successfully get feed.", data: results[0][0] });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const createNewFeed = async (req, res) => {
  try {
    const { description } = req.body;
    const { id } = req.user;
    const attachment = req.file ? req.file.path : null;
    const { error } = feedSchema.validate({
      description,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL create_new_feed(?,?,?)",
      [id, description, attachment],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(201).json({ message: "Successfully added new feed." });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const updateFeed = async (req, res) => {
  try {
    const { post_id } = req.params;
    const { use_exist_attached,description } = req.body;
    const attachment = req.file ? req.file.path : null;
    const { error } = feedUpdateSchema.validate({
      post_id,description,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL update_post(?,?,?)",
      [post_id, description, attachment?attachment:use_exist_attached?use_exist_attached:null],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(201).json({ message: "Successfully updated feed." });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const deleteFeed = async (req, res) => {
  try {
    const { post_id } = req.params;
    const { error } = likeSchema.validate({
      post_id,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL delete_post(?)",
      [post_id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(200).json({ message: "Successfully deleted feed" });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const feedLikes = async (req, res) => {
  try {
    const { post_id } = req.body;
    const { id } = req.user;
    const { error } = likeSchema.validate({
      post_id,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL toggle_post_like(?,?)",
      [id, post_id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(201).json({ message: "Successfully updated like." });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const addfeedComment = async (req, res) => {
  try {
    const { post_id, comment } = req.body;
    const { id } = req.user;
    const { error } = commentSchema.validate({
      post_id,
      comment,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL add_comment(?,?,?)",
      [id, post_id, comment],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(201).json({ message: "Successfully added comment." });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const getfeedComment = async (req, res) => {
  try {
    const { post_id } = req.body;
    const { id } = req.user;
    const { error } = likeSchema.validate({
      post_id,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL get_comment(?,?)",
      [id, post_id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res
          .status(200)
          .json({ message: "Successfully get comments.", data: results[0] });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

export const deletefeedComment = async (req, res) => {
  try {
    const { comment_id } = req.params;
    const { error } = commentDeleteSchema.validate({
      comment_id,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    DatabaseConnection.DB.query(
      "CALL delete_comment(?)",
      [comment_id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(200).json({ message: "Successfully deleted comment" });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};
