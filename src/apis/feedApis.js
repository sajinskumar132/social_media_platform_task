import ApiConfig from "./apiConfig";

export const getFeeds = async (data) => {
  try {
    const response = await ApiConfig.post("/feed/get_feeds", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getFeedById = async (feed_id) => {
  try {
    const response = await ApiConfig.get(`/feed/${feed_id}/get_feed_by_id`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createNewFeed = async (data) => {
  try {
    const response = await ApiConfig.post("/feed/create_new_feed", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  } catch (error) {
    throw error;
  }
};


export const updateFeed = async (post_id,data) => {
  try {
    const response = await ApiConfig.put(`/feed/${post_id}/update_feed`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  } catch (error) {
    throw error;
  }
};

export const feedLike = async (data) => {
  try {
    const response = await ApiConfig.post("/feed/feed_like", data);
    return response;
  } catch (error) {
    throw error;
  }
};


export const deleteFeed = async (feed_id) => {
  try {
    const response = await ApiConfig.delete(`/feed/${feed_id}/deleteFeed`);
    return response;
  } catch (error) {
    throw error;
  }
};

export const getComments = async (data) => {
  try {
    const response = await ApiConfig.post("/feed/get_feed_comment", data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addComment = async (data) => {
  try {
    const response = await ApiConfig.post("/feed/add_feed_comment", data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteComment = async (comment_id) => {
  try {
    const response = await ApiConfig.delete(`/feed/${comment_id}/delete_feed_comment`);
    return response;
  } catch (error) {
    throw error;
  }
};