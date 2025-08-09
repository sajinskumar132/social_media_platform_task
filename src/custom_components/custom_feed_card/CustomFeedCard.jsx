import React from "react";
import {
  FaUserCircle,
  FaRegCommentDots,
  FaEdit,
  FaThumbsUp,
} from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "./CustomFeedCard.css";
function CustomFeedCard({
  feed,
  onLike,
  onToggleComments,
  commentOpenFor,
  comments = [],
  newComment,
  setNewComment,
  onAddComment,
  onDeleteComment,
  onEdit,
  onDelete,
}) {
  const isCommentOpen = commentOpenFor === feed.upp_id;

  return (
    <div className="custom-feed-card">
      <div className="custom-feed-header">
        <FaUserCircle size={40} />
        <div className="custom-feed-user-info">
          <strong>{feed.upd_name || "Unknown User"}</strong>
          <p className="custom-feed-date">
            {new Date(feed.upp_created_date).toLocaleString()}
          </p>
        </div>
      </div>

      <div
        className="custom-feed-content"
        dangerouslySetInnerHTML={{ __html: feed.upp_description }}
      ></div>

      {feed.upp_attachment && (
        <div className="custom-feed-image">
          <img
            src={`${process.env.REACT_APP_API_ROOT_URL}${feed.upp_attachment.replace(
              /\\/g,
              "/"
            )}`}
            alt="Post"
          />
        </div>
      )}

      <div className="custom-feed-footer">
        <button onClick={() => onLike(feed.upp_id)}>
          <FaThumbsUp /> {feed.user_liked ? "UnLike" : "Like"} (
          {feed.like_count})
        </button>
        <button onClick={() => onToggleComments(feed.upp_id)}>
          <FaRegCommentDots /> Comment ({feed.comment_count})
        </button>

        {feed.is_created_current_user === 1 && (
          <>
            <button onClick={() => onEdit(feed.upp_id)}>
              <FaEdit /> Edit
            </button>
            <button onClick={() => onDelete(feed.upp_id)}>
              <MdDelete /> Delete
            </button>
          </>
        )}
      </div>

      {isCommentOpen && (
        <div className="custom-comment-section">
          {/* Comments List */}
          {comments.length > 0 ? (
            comments.map((comment) => (
              <div className="custom-comment-container">
                <div key={comment.comment_id} className="custom-comment-item">
                  <FaUserCircle size={25} style={{ marginRight: 8 }} />
                  <div>
                    <strong>{comment.upd_name}</strong>
                    <p style={{ margin: 0 }}>{comment.upc_comment}</p>
                    <small className="custom-comment-date">
                      {new Date(comment.upc_created_at).toLocaleString()}
                    </small>
                  </div>
                  <div></div>
                </div>
                {comment.is_commented_current_user === 1 && (
                  <button
                    className="custom-comment-delete-btn"
                    onClick={() => onDeleteComment(comment.upc_id)}
                  >
                    <MdDelete size={18} />
                  </button>
                )}
              </div>
            ))
          ) : (
            <p style={{ color: "#888", textAlign: "center" }}>
              No comments yet
            </p>
          )}

          {/* Add Comment Input */}
          <div className="custom-add-comment-container">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onAddComment(feed.upp_id);
                }
              }}
              className="custom-comment-input"
            />
            <button
              onClick={() => onAddComment(feed.upp_id)}
              className="custom-add-comment-btn"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomFeedCard;
