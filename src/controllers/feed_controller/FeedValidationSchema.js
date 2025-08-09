import Joi from "joi";

const feedSchema = Joi.object({
  description: Joi.string().required().messages({
    "string.empty": "Description is required.",
  }),
});

const feedUpdateSchema = Joi.object({
  post_id: Joi.number().required().messages({
    "any.required": "Post ID is required.",
  }),
  description: Joi.string().required().messages({
    "string.empty": "Description is required.",
  }),
});

const likeSchema = Joi.object({
  post_id: Joi.number().required().messages({
    "any.required": "Post ID is required.",
  }),
});

const commentSchema = Joi.object({
  post_id: Joi.number().required().messages({
    "any.required": "Post ID is required.",
  }),
  comment: Joi.string().max(255).required().messages({
    "string.empty": "Comment is required.",
    "string.min": "Comment must be at least 1 characters.",
    "string.max": "Comment must be less than 15 characters.",
  }),
});

const commentDeleteSchema = Joi.object({
  comment_id: Joi.number().required().messages({
    "any.required": "Comment id is required.",
  }),
});

export { feedSchema, likeSchema, commentSchema, commentDeleteSchema ,feedUpdateSchema};
