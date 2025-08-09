import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { loginSchema } from "./UserValidationSchema.js";
import { userAddAndEditSchema } from "./UserValidationSchema.js";
import { DatabaseConnection } from "../../connections/databaseConnection.js";
import { UserServiceClass } from "../../helpers_services/userServices.js";

export const userLogin = async (req, res) => {
  try {
    const { user_name, password } = req.body;
    const { error } = loginSchema.validate({
      user_name,
      password,
    });
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    const user = await UserServiceClass.getUserByUserName(user_name);

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials." });
    }
     if (user.upd_status!=1) {
      return res.status(400).json({ message: "Your account is inactive. Please contact the administrator." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.upd_password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid credentials." });
    }

    const token = jwt.sign(
      {
        id: user.upd_id,
        user_name: user.upd_user_name,
        role: user.upd_role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const createNewUser = async (req, res) => {
  try {
    const { name,user_name, email, password} = req.body;

    const { error } = userAddAndEditSchema.validate({
      name,
      user_name,
      email,
      password,
    });
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    const user = await UserServiceClass.getUserByUserName(user_name);
    if (user) {
      return res.status(400).json({ message: "Username already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    DatabaseConnection.DB.query(
      "CALL create_new_user(?,?,?,?,?,?)",
      [name,user_name, email, hashedPassword, 1, 1],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res.status(201).json({ message: "New account created successfully. Please log in."});
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};

//get_user_details

export const getUserDetailsById = async (req, res) => {
  try {
    const { id } = req.user;
    DatabaseConnection.DB.query(
      "CALL get_user_details(?)",
      [id],
      (err, results) => {
        if (err) {
          console.error("Database error:", err);
          return res.status(500).json({ error: "Database error." });
        }
        res
          .status(200)
          .json({ message: "Successfully get user_details.", data: results[0][0] });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Internal server error." });
  }
};