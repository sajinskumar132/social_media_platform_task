import Joi from "joi";

const loginSchema = Joi.object({
  user_name: Joi.string().required().messages({
    "string.empty": "Username is required.",
  }),
  password: Joi.string().required().messages({
    "string.empty": "Password is required.",
  })
});

const userAddAndEditSchema = Joi.object({
  name: Joi.string().min(3).max(50).required().messages({
    "string.empty": "Name is required.",
    "string.min": "Name must be at least 3 characters.",
    "string.max": "Name must be less than 50 characters."
  }),

  user_name:Joi.string().min(5).max(15).required().messages({
    "string.empty": "Name is required.",
    "string.min": "Name must be at least 5 characters.",
    "string.max": "Name must be less than 15 characters."
  }),

  email: Joi.string().email().required().messages({
    "string.empty": "Email is required.",
    "string.email": "Email must be a valid email address."
  }),

  password: Joi.string().min(6).required().messages({
    "string.empty": "Password is required.",
    "string.min": "Password must be at least 6 characters long."
  }),
});

export { loginSchema,userAddAndEditSchema };
